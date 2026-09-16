from database import Base
from sqlalchemy import Column, Integer, String, ForeignKey, Enum, DateTime
from sqlalchemy.orm import relationship
import enum
from datetime import datetime, timezone

class Status(enum.Enum):
    WAITING = 'waiting'
    IN_PROGRESS = 'in_progress'
    COMPLETED = 'completed'
    FORFEITED = 'forfeited'
    DRAW = 'draw'

class UserRole(enum.Enum):
    USER = 'user'
    ADMIN = 'admin'

class User(Base):
    __tablename__ = 'user'

    user_id = Column(Integer, index=True, primary_key=True)
    username = Column(String, unique=True)
    hashed_password = Column(String, nullable=False)
    user_role = Column(
        Enum(
            UserRole,
            values_callable=lambda obj: [e.value for e in obj],
            name='userrole'
        ),
        default=UserRole.USER,
        nullable=False
    )
    email = Column(String, nullable=False, unique=True)

class Match(Base):
    __tablename__ = 'match'

    match_id = Column(Integer, index=True, primary_key=True)
    
    player1_id = Column(Integer, ForeignKey('user.user_id'), nullable=False)
    player2_id = Column(Integer, ForeignKey('user.user_id'), nullable=True)
    current_turn_id = Column(Integer, ForeignKey('user.user_id'), nullable=True)
    winner_id = Column(Integer, ForeignKey('user.user_id'), nullable=True)
    
    status = Column(Enum(Status), default=Status.WAITING, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    player1 = relationship("User", foreign_keys=[player1_id])
    player2 = relationship("User", foreign_keys=[player2_id])
    current_turn = relationship("User", foreign_keys=[current_turn_id])
    winner = relationship("User", foreign_keys=[winner_id])

    