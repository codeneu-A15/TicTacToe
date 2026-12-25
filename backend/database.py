import os
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase,sessionmaker
from dotenv import load_dotenv

load_dotenv(".env")

DATABASE_URL_LINK = os.getenv("DATABASE_URL_LINK")

if not DATABASE_URL_LINK:
    raise ValueError("Can't find database url")

engine = create_engine(DATABASE_URL_LINK ,pool_pre_ping=True)

SessionLocal = sessionmaker(autoflush=False,bind=engine)

class Base(DeclarativeBase):
    pass