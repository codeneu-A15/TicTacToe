from fastapi import (APIRouter , Depends , HTTPException)
from typing import Annotated
from dependency.security import get_current_user
from ..models import User
from dependency.db_dependency import db_dependency
from models import Match , Status
from sqlalchemy.exc import OperationalError
from fastapi import status



router = APIRouter(
    tags=["game"],
    prefix="/game"
)

user_dependency = Annotated[User, Depends(get_current_user)]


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

    match_model = db.query(Match).filter(Match.match_id == match_id).first()

    if not match_model:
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

