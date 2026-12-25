from fastapi import (APIRouter , Depends , 
HTTPException , WebSocketException , WebSocket , Query ,WebSocketDisconnect , status , Path , concurrency)
from pydantic import BaseModel , ConfigDict ,Field , TypeAdapter , ValidationError
from typing import Annotated
from Routers.dependency.security import get_current_user
from Routers.dependency.webSocketManager import ConnectionManager
from models import User , Match , Status
from Routers.dependency.db_dependency import db_dependency 
from sqlalchemy.exc import OperationalError , SQLAlchemyError 
from database import SessionLocal
from sqlalchemy import select , or_
from sqlalchemy.orm import joinedload
import logging
from  Routers.user import Userinfo

logger = logging.getLogger(__name__)

router = APIRouter(
    tags=["game"],
    prefix="/game"
)

user_dependency = Annotated[User, Depends(get_current_user)]


manager = ConnectionManager()


class GetMatchDataResponseModel(BaseModel):
   model_config = ConfigDict(from_attributes=True)
   match_id : int
   status : Status
   player1 : Userinfo 
   player2 : Userinfo | None


class CreateGameResponseModel(BaseModel):
    model_config = ConfigDict(from_attributes= True)
    match_id : int 
    status : Status

class JoinGameResponseModel(BaseModel):
    message : str
    match_id : int

class CancelSearchResponseModel(BaseModel):
    message : str

class MakeMoveRequestModel(BaseModel):
    index : int = Field(ge=0 , le=8)


adapter = TypeAdapter(MakeMoveRequestModel)



def set_winner(match_id : int , match_win : str ,  isForfeited : bool = False):

    with SessionLocal() as db:

        try:

            match_model = db.scalar(
                select(Match).where(Match.match_id == int(match_id)).with_for_update()
            )

            if match_model is None:
                logger.warning("Can't find with match with id %s", match_id)
                return

            if match_model.status != Status.IN_PROGRESS:
                logger.warning("Match result already saved")
                return
    
            if isForfeited:
                match_model.status = Status.FORFEITED

            elif match_win ==  "Draw":
                match_model.status = Status.DRAW

            else :
                match_model.status = Status.COMPLETED

            if match_win !=  "Draw":

               match_model.winner_id = match_model.player1_id if match_win =="X" else match_model.player2_id

            db.commit()

        except SQLAlchemyError:
            db.rollback()
            logger.exception("Failed to save result for match %s", match_id) 



def websocket_security(token : str , match_id : int):

    with SessionLocal() as db:
        user = get_current_user(token=token , db=db)

        match = db.scalar(select(Match).where(Match.match_id == match_id))

        return user , match
    


@router.post("/create_game" , status_code=status.HTTP_201_CREATED ,response_model=CreateGameResponseModel)
def create_game(user : user_dependency ,db : db_dependency):

    try : 
        match_model = Match(
        player1_id = user.user_id
       )
    
        db.add(match_model)
        db.commit()
        db.refresh(match_model)
    
        return match_model

    except OperationalError as oE:
        logger.exception("Failed to create match")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later."
        ) from oE

    except Exception as E:
        logger.exception("Failed to create match ")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server."
        ) from E


@router.post("/join_game/{match_id}" , status_code=status.HTTP_200_OK , response_model=JoinGameResponseModel)
def join_game(user : user_dependency , db : db_dependency , match_id : Annotated[int , Path(gt=0)] ):
   
    try :     

        match_model = db.scalar(select(Match).where(Match.match_id == match_id).with_for_update())
    

        if  match_model is None:
            raise HTTPException(status_code=404 , detail="Match not found")

        if match_model.status != Status.WAITING or match_model.player2_id is not None: 
            raise HTTPException(status_code=409 , detail="room is already full")
    
        if match_model.player1_id == user.user_id:
            raise HTTPException(status_code=400, detail="You cannot join your own game")
 
        match_model.player2_id = user.user_id
        match_model.status = Status.IN_PROGRESS
        db.commit()
        return {"message": "Joined successfully" , "match_id" : match_id}

    except HTTPException:
        raise

    
    except OperationalError as OE:

        logger.exception("Failed to join match %s", match_id)
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later."
        ) from OE

    except Exception as E:

        logger.exception("Failed to join match %s", match_id)
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server."
        ) from E


    
@router.delete("/matches/{match_id}/cancel" , status_code=status.HTTP_200_OK , response_model=CancelSearchResponseModel)
def cancel_search(match_id: Annotated[int , Path(gt=0)], user: user_dependency, db: db_dependency):
    try:
        stmt = (
            select(Match)
            .where(
                Match.match_id == match_id,
                Match.player1_id == user.user_id,
            )
            .with_for_update()
        )
        match = db.scalar(stmt)

        if match is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Match not found",
            )

        if match.status != Status.WAITING:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Match already started",
            )

        db.delete(match)
        db.commit()
        return {"message": "Search cancelled"}

    except HTTPException:
        raise
    except OperationalError as OE:
        logger.exception("Failed to cancel match %s",match_id) 
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later.",
        ) from OE
    except Exception as E:
        logger.exception("Failed to cancel match %s",match_id)
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server.",
        ) from E


@router.get("/matches/{match_id}" , response_model=GetMatchDataResponseModel , status_code=status.HTTP_200_OK)
def get_match_data(match_id : Annotated[int , Path(gt=0)] , db : db_dependency , user : user_dependency):
    try:

        stmt=select(Match).where(match_id == Match.match_id , or_(Match.player1_id == user.user_id , Match.player2_id == user.user_id)) \
                 .options(joinedload(Match.player1) , joinedload(Match.player2))
        match_data = db.scalar(stmt)

        if match_data is None:
            raise HTTPException(status_code=404 ,detail= "Match not found")
        
        return match_data
    
    except HTTPException:
        raise
    
    except OperationalError as OE:
        logger.exception("Failed to get data because of db error for  match %s" , match_id)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later.",
        ) from OE

    except Exception as E:
        logger.exception("Caught error while getting data for match %s" , match_id)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server.",
        ) from E

    
    
@router.websocket("/ws/{match_id}")  # don't put db dependency with database as the connection pool will remain open
async def websocketRoute(websocket : WebSocket , match_id : Annotated[int ,Path(gt=0)] , token : str | None = Query(default= None)):
    try:
        if token is None:
            raise WebSocketException(1008)

        user , match = await concurrency.run_in_threadpool(websocket_security,token , match_id)     # here we have to send token as query parameter

        if match is None or (match.player1_id != user.user_id and match.player2_id != user.user_id) or match.status != Status.IN_PROGRESS:
            raise WebSocketException(1008 , reason="No valid match found")
        
    except HTTPException:
        raise WebSocketException(code=1008, reason="Unauthorized")

    except WebSocketException:
        raise
        
    except Exception:
        logger.exception("Caught an error")
        await websocket.close(code=1011) 
        return
      
    connection_result = await manager.connect(user_id = user.user_id ,websocket=websocket ,  gameId= str(match_id) )

    if not connection_result:
        return
    
    try:
        engine = manager.active_connections[str(match_id)]["engine"]
        await websocket.send_json(engine.get_state())
        
        while True:

            try:
               data = await websocket.receive_json()  
               msg =  adapter.validate_python(data)

            except ValidationError as e:
                await websocket.send_json({"type": "error", "detail": e.errors()[0]["msg"]})
                continue

            except ValueError:
                await websocket.send_json({"type" : "error" , "detail" : "Invalid data received"})
                continue

            player_mark = "X" if user.user_id == match.player1_id else "O"

            res = engine.make_move(msg.index , player_mark)
            
            if not res:
                continue

            if engine.winner is not None:
                match_status = engine.winner
                await  concurrency.run_in_threadpool(set_winner,match_id , match_status , False)
                await manager.broadcast(engine.get_state() , gameId=str(match_id))
                break
                
            await manager.broadcast(engine.get_state(), gameId=str(match_id))



    except WebSocketDisconnect:

        room = manager.active_connections.get(str(match_id))

        if room:

            engine = room["engine"]
            sockets = room["sockets"]
 
            active_player_index = 2 if user.user_id ==match.player1_id else 1

            active_player_mark = "X" if active_player_index == 1 else "O"

            manager.disconnect(user_id =  user.user_id , gameId= str(match_id))


            if engine.winner is None:
                    engine.winner = active_player_mark
                    
                    await concurrency.run_in_threadpool(set_winner , match_id ,engine.winner ,True)       
                    await manager.broadcast(engine.get_state(), gameId=str(match_id))
        
                       
    finally:

            manager.disconnect(user_id =  user.user_id , gameId= str(match_id))            