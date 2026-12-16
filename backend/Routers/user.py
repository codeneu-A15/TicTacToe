from fastapi import APIRouter , Depends 
from starlette import status
from typing import Annotated
from models import User , Status ,Match
from Routers.dependency.security import get_current_user
from Routers.dependency.db_dependency import db_dependency
from pydantic import BaseModel , ConfigDict 
from sqlalchemy import or_ , select , func 
from sqlalchemy.orm import joinedload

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
    win_rate : float

class ActiveMatchListModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    match_id : int
    player1_id : int
    player1 : Userinfo

class DashboardDataModel(BaseModel):
    player_stats : PlayerStats
    user_info : Userinfo
    leaderboard_data : list[LeaderBoardResponseModel]
    active_match : list[ActiveMatchListModel]
    match_history :  list[MatchHistory]
    


@router.get("/dashboard_data" , response_model=DashboardDataModel ,status_code=status.HTTP_200_OK)
def get_dashboard_data(user : user_dependency , db : db_dependency):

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
            win_rate = round((wins/total)*100 , 2) if total else 0.0
        )

    match_list = db.scalars(select(Match).where(match_played , completed).order_by(Match.match_id.desc()).limit(20)).all()


    wins_col = func.count().filter(Match.winner_id == User.user_id).label("wins")

    data = (
    select(
        User.username,
        wins_col,
        func.count(Match.match_id).label("total"),
    )
    .join(Match, or_(Match.player1_id == User.user_id, Match.player2_id == User.user_id))
    .where(completed)
    .group_by(User.user_id, User.username)
    .order_by(wins_col.desc())
    .limit(10)
)

    leaderboard_data = db.execute(data).all()

    match_leaderboard = [
         {
             "username" : row.username , 
             "wins" : row.wins,
             "win_rate" : round((row.wins/row.total)*100 , 2) if row.total else 0.0
         }
        for row in leaderboard_data 
    ]

  
    active_match_data = Match.status.in_([Status.WAITING])

    active_match = db.scalars(
       select(Match)
       .options(joinedload(Match.player1)) # without this on loading each match one more query goes for
       .where(active_match_data)           # player info...instead loads player1 column intially
       .order_by(Match.match_id.desc()).limit(20)
    ).all()

    

    return {
            "player_stats"  : stats ,
            "user_info" :  user ,
            "match_history"  : match_list ,
            "leaderboard_data" :  match_leaderboard ,
            "active_match" :  active_match
            }