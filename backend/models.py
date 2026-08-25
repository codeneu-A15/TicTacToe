from database import Base
from sqlalchemy import Column, Integer, String, ForeignKey,Enum ,DateTime
import enum
from datetime import datetime, timezone


class Status(enum.Enum):
    
    WAITING = 'waiting'
    INPROGRESS = 'inprogress'
    COMPLETED = 'completed'

class UserRole(enum.Enum):
    USER = 'user'
    ADMIN = 'admin'
    
class User(Base):
    __tablename__ = 'user'


    user_id =  Column(Integer , index = True , primary_key = True)
    username = Column(String , unique = True)
    hashed_password = Column(String , nullable = False)
    user_role = Column(
        Enum(
            UserRole,
            values_callable=lambda enum_cls: [role.value for role in enum_cls],
            name='userrole'
        ),
        default=UserRole.USER,
        nullable=False
    )
    email = Column(String , nullable=False , unique=True)


class Match(Base):
    __tablename__ = 'match'

    match_id = Column(Integer , index = True , primary_key = True)
    player1_id = Column(Integer , ForeignKey('user.user_id'))
    player2_id = Column(Integer , ForeignKey('user.user_id'))
    current_turn_id = Column(Integer , ForeignKey('user.user_id'))
    status  = Column(Enum(Status))
    board_state = Column(String)
    winner_id = Column(Integer , ForeignKey('user.user_id'))
    created_at = Column(DateTime,default= lambda:datetime.now(timezone.utc))


