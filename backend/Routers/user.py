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


class LeaderBoardResponseModel(BaseModel):
    username : str
    wins : int

class ActiveMatchListModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    match_id : int
    player1_id : int
    player1 : Userinfo


@router.get("/user_data" , response_model=Userinfo)
def get_user_info(user : user_dependency , db : db_dependency):

    user_info = Userinfo.model_validate(user)

    return user_info



@router.get("/dashboard" , response_model=PlayerStats)
def get_dashboard(user : user_dependency , db : db_dependency):

    match_played = or_(Match.player1_id == user.user_id , Match.player2_id == user.user_id)
    completed = Match.status.in_([Status.COMPLETED , Status.DRAW , Status.FORFEITED])

    output = db.execute(
          select(func.count().label("total"),
            func.count().filter(Match.winner_id == user.user_id).label("won"),
            func.count().filter(Match.status == Status.DRAW).label("draw")
        ).where(match_played , completed)
    ).one()

    total , wins , draws = output.total , output.won , output.draw


    stats= PlayerStats(
            wins=wins, 
            total=total,
            draws=draws,
            loss=total-wins-draws,
            win_rate = (wins/total)*100 if total else 0.0
        )
    return stats
    


@router.get("/history" , response_model=list[MatchHistory])
def get_history(user : user_dependency , db : db_dependency):

    match_played = or_(Match.player1_id == user.user_id , Match.player2_id == user.user_id)
    completed = Match.status.in_([Status.COMPLETED , Status.DRAW , Status.FORFEITED])

    match_list = db.scalars(select(Match).where(match_played , completed).order_by(Match.match_id.desc())).all()

    return [MatchHistory.model_validate(m) for m in match_list]
    
@router.get("/leaderboard" , response_model=list[LeaderBoardResponseModel])
def get_leaderbaord(user : user_dependency , db : db_dependency):

    has_winner = Match.status.in_([Status.COMPLETED , Status.FORFEITED])

    output = (
            select(User.username , func.count(Match.winner_id).label("wins")).where(has_winner).limit(10)
            .join(User , Match.winner_id==User.user_id)
            .group_by(User.username)
            .order_by(func.count(Match.winner_id).desc())
    )

    leaderboard_data = db.execute(output).all()

    match_leaderboard = [
         {
             "username" : row.username , 
             "wins" : row.wins
         }
        for row in leaderboard_data 
    ]

    return match_leaderboard  


    
 
@router.get("/active_matches" , response_model=list[ActiveMatchListModel])
def get_active_match(user : user_dependency , db : db_dependency):

   active_match = Match.status.in_([Status.WAITING])

   output = db.scalars(
       select(Match).where(active_match)
   ).all()

   return [ActiveMatchListModel.model_validate(m) for m in output]

    
    



   

    

  







