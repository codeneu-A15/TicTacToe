from fastapi import (APIRouter , Depends , HTTPException , WebSocket , Query ,WebSocketDisconnect , status)
from typing import Annotated
from Routers.dependency.security import get_current_user
from Routers.dependency.webSocketManager import ConnectionManager
from models import User , Match
from Routers.dependency.db_dependency import db_dependency 
from models import Match , Status
from sqlalchemy.exc import OperationalError
from database import SessionLocal
from sqlalchemy import select

router = APIRouter(
    tags=["game"],
    prefix="/game"
)

user_dependency = Annotated[User, Depends(get_current_user)]



manager = ConnectionManager()

def get_db_game(match_id : str , isForfeited : bool = False):

    with SessionLocal() as db:
        match_model = db.scalar(
            select(Match).where(Match.match_id == int(match_id))
    )

        if match_model is None:
            raise HTTPException(status_code=404, detail="Match not found")

    
        if isForfeited:
            match_model.status = Status.FORFEITED

        elif manager.active_connections[match_id]["engine"].winner ==  "Draw":
            match_model.status = Status.DRAW

        else :
            match_model.status = Status.COMPLETED

        if manager.active_connections[match_id]["engine"].winner !=  "Draw":

            match_model.winner_id = match_model.player1_id if manager.active_connections[match_id]["engine"].winner =="X" else match_model.player2_id

        db.commit()






@router.post("/create_game")
def create_game(user : user_dependency ,db : db_dependency):

    if user is None :
        raise HTTPException(status_code=401 , detail="Failed authentication")

    try : 
        match_model = Match(
        player1_id = user.user_id
       )
    
        db.add(match_model)
        db.commit()
        db.refresh(match_model)
    
        return {"match_id": match_model.match_id, "status": "waiting"}

    except OperationalError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later."
        )

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server."
        )


@router.post("/join_game/{match_id}")
def join_game(user : user_dependency , db : db_dependency , match_id : int):
   

    if user is None :
        raise HTTPException(status_code=401 , detail="Failed authentication")

    match_model = db.scalar(select(Match).where(Match.match_id == match_id))

    if  match_model is None:
        raise HTTPException(status_code=404 , detail="Match not found")

    if match_model.player2_id : 
        raise HTTPException(status_code=400 , detail="room is already full")
    
    if match_model.player1_id == user.user_id:
        raise HTTPException(status_code=400, detail="You cannot join your own game")

    try :      
        match_model.player2_id = user.user_id
        match_model.status = Status.IN_PROGRESS
        db.commit()
        return {"message": "Joined successfully", "match_id": match_id}

    
    except OperationalError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later."
        )

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server."
        )





@router.websocket("/ws/{match_id}")  # don't put db dependency with database as the connection pool will remain open
async def websocketRoute(websocket : WebSocket , match_id : str , token : str | None = Query(default= None)):

    try:
        user = get_current_user(token=token)      # here we have to send token as query parameter
    except Exception:
        await websocket.close(code=1008, reason="Unauthorized")
        return
      
    await manager.connect(websocket=websocket  , gameId= match_id)


    try:
        
        while True:
            data = await websocket.receive_json()

            engine = manager.active_connections[match_id]["engine"]

            player_mark = "X" if websocket == manager.active_connections[match_id]["sockets"][0] else "O"

            engine.make_move(data["index"] , player_mark)

            if engine.winner is not None:
                get_db_game(match_id , False)
                await manager.broadcast(engine.get_state() , gameId=match_id)
                break
                
            await manager.broadcast(engine.get_state(), gameId=match_id)



    except WebSocketDisconnect:

        room = manager.active_connections.get(match_id)

        if room:

            engine = room["engine"]
            sockets = room["sockets"]
 
            active_player_index = 1 if websocket == sockets[0] else 0

            active_player_mark = "X" if active_player_index == 0 else "O"

            if engine.winner is None:
                    engine.winner = active_player_mark

            get_db_game(match_id , True)

            manager.disconnect(websocket=websocket , gameId= match_id)

            await manager.broadcast(engine.get_state() , gameId= match_id)

