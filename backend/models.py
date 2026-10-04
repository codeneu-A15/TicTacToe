from database import Base
from sqlalchemy import String, ForeignKey, Enum, DateTime 
from sqlalchemy.orm import relationship , Mapped , mapped_column
import enum
from datetime import datetime, timezone
from typing import Optional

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

    user_id : Mapped[int] = mapped_column(index=True, primary_key=True)
    username : Mapped[str] = mapped_column(String(50) , unique=True)
    hashed_password : Mapped[str] = mapped_column(String(250))
    user_role : Mapped[UserRole] = mapped_column(
        Enum(
            UserRole,
            values_callable=lambda obj: [e.value for e in obj],
            name='userrole'
        ),
        default=UserRole.USER,
    )
    email : Mapped[str] = mapped_column(String(50) ,unique=True)

class Match(Base):
    __tablename__ = 'match'

    match_id : Mapped[int] = mapped_column(index=True, primary_key=True)
    
    player1_id : Mapped[int] = mapped_column(ForeignKey('user.user_id'))
    player2_id : Mapped[Optional[int]] = mapped_column(ForeignKey('user.user_id'))
    winner_id : Mapped[Optional[int]] = mapped_column(ForeignKey('user.user_id'), default= None)
    
    status: Mapped[Status] = mapped_column(
    Enum(Status, values_callable=lambda obj: [e.value for e in obj], name="match_status"),
    default=Status.WAITING,
)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    player1 : Mapped["User"] = relationship("User", foreign_keys=[player1_id])
    player2 : Mapped[Optional["User"]] = relationship("User", foreign_keys=[player2_id])
    winner : Mapped[Optional["User"]] = relationship("User", foreign_keys=[winner_id])

    