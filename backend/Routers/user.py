from fastapi import APIRouter , Depends 
from typing import Annotated
from models import User , Status ,Match
from Routers.dependency.security import get_current_user
from Routers.dependency.db_dependency import db_dependency
from pydantic import BaseModel , ConfigDict 
from sqlalchemy import or_ , select , func 


router = APIRouter(
    prefix='/u',
    tags=['user']
)

user_dependency = Annotated[User , Depends(get_current_user)]


class PlayerStats(BaseModel):
    total : int  
    wins : int 
    draws : int  
    loss : int
    win_rate : float

class Userinfo(BaseModel):
    model_config = ConfigDict(from_attributes= True)
    user_id : int
    username : str

class MatchHistory(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    match_id : int
    status : Status
    winner_id : int | None = None

class DashBoardResponseModel(BaseModel):
    userinfo : Userinfo
    stats  : PlayerStats

class LeaderBoardResponseModel(BaseModel):
    username : str
    won : int
    win_rate : float
    total : int






@router.get("/get_dashboard" , response_model=DashBoardResponseModel)
def get_dashboard(user : user_dependency , db : db_dependency):

    match_played = or_(Match.player1_id == user.user_id , Match.player2_id == user.user_id)
    completed = Match.status.in_([Status.COMPLETED , Status.DRAW , Status.FORFEITED])

    output = db.execute(
          select(func.count().where(match_played , completed).label("total"),
            func.count().where(Match.winner_id == user.user_id).label("won"),
            func.count().where(Match.status == Status.DRAW).label("draw")
        ).where(match_played , completed)
    ).one()

    total , wins , draws = output.total , output.won , output.draw


    return DashBoardResponseModel(
        userinfo=  Userinfo.model_validate(user) , 
        stats= PlayerStats(
            wins=wins, 
            total=total,
            draws=draws,
            loss=total-wins-draws,
            win_rate = (wins/total)*100 if total else 0.0
        )
    )


@router.get("/history" , response_model=list[MatchHistory])
def get_history(user : user_dependency , db : db_dependency):

    match_played = or_(Match.player1_id == user.user_id , Match.player2_id == user.user_id)
    completed = Match.status.in_([Status.COMPLETED , Status.DRAW , Status.FORFEITED])

    match_list = db.scalars(select(Match).where(match_played , completed).order_by(Match.match_id.desc())).all()

    return [MatchHistory.model_validate(m) for m in match_list]
    
@router.get("/leaderboard" , response_model=list[LeaderBoardResponseModel])
def get_leaderbaord(user : user_dependency , db : db_dependency):
    pass


    
    

    
    



   

    

  








