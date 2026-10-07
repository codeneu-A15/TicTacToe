from database import SessionLocal
from typing import Annotated
from fastapi import Depends
from sqlalchemy.orm import Session


def get_db():
    with SessionLocal() as db:
        yield db

   

db_dependency = Annotated[Session , Depends(get_db)]


        