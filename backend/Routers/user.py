from fastapi import APIRouter , Depends
from typing import Annotated
from models import User
from Routers.dependency.security import get_current_user
from Routers.dependency.db_dependency import db_dependency


router = APIRouter(
    prefix='/u',
    tags=['user']
)

user_dependency = Annotated[User , Depends(get_current_user)]

