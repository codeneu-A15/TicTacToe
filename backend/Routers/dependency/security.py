from fastapi import HTTPException
import os
from fastapi.params import Depends
from dotenv import load_dotenv
from fastapi.security import OAuth2PasswordBearer
from jose import jwt,JWTError
from passlib.context import CryptContext
from .db_dependency import db_dependency
from models import User,UserRole
from datetime import datetime,timezone,timedelta
from typing import Annotated
from sqlalchemy import select


bcrypt_context = CryptContext(schemes=['bcrypt'] , deprecated = 'auto')

oauth_bearer = OAuth2PasswordBearer(tokenUrl="/auth/token")



env_load_status = load_dotenv('.env')

if not env_load_status:
    raise FileNotFoundError

SECRET_KEY = os.getenv("SECRET_KEY")

if not SECRET_KEY:
    raise ValueError

ALGORITHM = 'HS256'



def create_access_token(username : str , user_id : int , user_role , exp_time : timedelta):

    role_value = user_role.value if hasattr(user_role, 'value') else str(user_role)

    exp_at = datetime.now(timezone.utc) + exp_time

    encode = {
        'user' : username,
        'id' : str(user_id),
        'role' : role_value,
        'exp' : exp_at
    }

    return jwt.encode(encode,SECRET_KEY,algorithm=ALGORITHM)


def get_current_user(token : Annotated[ str , Depends(oauth_bearer)] , db : db_dependency):

    try:
        payload = jwt.decode(token , SECRET_KEY , algorithms=[ALGORITHM])

        username : str =  payload.get('user')
        user_id : str = payload.get('id')

        if user_id is None or username is None :
            raise HTTPException(status_code=401, detail='Could not validate user.')

        user = db.scalar(select(User).where( User.username == username , User.user_id == int(user_id)))

        if not user:
            raise HTTPException(status_code=401, detail='User does not exist')

        return user

    except (JWTError , ValueError , TypeError):
        raise HTTPException(status_code=401, detail='Could not validate user.')


def admin_verify(user : Annotated[User , Depends(get_current_user)]):

    if user.user_role != UserRole.ADMIN:
        raise HTTPException(status_code=403 , detail='Not authorised for this action')

    return user


def authenticate_user(username : str , password : str , db):

    user = db.scalar(select(User).where(User.username == username))

    if not user:
        return False

    if not bcrypt_context.verify(password , user.hashed_password):
        return False

    return user
