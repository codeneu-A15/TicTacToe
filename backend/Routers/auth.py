from datetime import timedelta
from typing import Annotated
from sqlalchemy.exc import IntegrityError,DataError,OperationalError
from fastapi import APIRouter,HTTPException,Depends
from pydantic import BaseModel,Field
from Routers.dependency.db_dependency import db_dependency
from Routers.dependency.security import bcrypt_context , authenticate_user , create_access_token , get_current_user
from models import User
from starlette import status
from fastapi.security import OAuth2PasswordRequestForm


router = APIRouter(
    prefix='/auth',
    tags=['auth']
)


class CreateUserRequest(BaseModel):
    username : str = Field(min_length=3 , max_length=20)
    email : str = Field(min_length=5 , max_length=30)
    password : str = Field(min_length=5)

class TokenResponse(BaseModel):
    access_token : str
    token_type : str



@router.post('/create_user' , status_code=status.HTTP_201_CREATED)
def create_user(user : CreateUserRequest , db : db_dependency):

    try :
        user_model  = User(
            username= user.username,
            email = user.email,
            hashed_password=bcrypt_context.hash(user.password),
        )

        db.add(user_model)
        db.commit()

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this username already exists."
        )

    except DataError :
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Invalid data format provided (e.g., text too long)."
        )

    except OperationalError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Service temporarily unavailable. Please try again later."
        )

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred on the server."
        )

@router.post('/token' ,status_code=status.HTTP_200_OK,response_model=TokenResponse)
def login_access_token(form_data : Annotated[OAuth2PasswordRequestForm , Depends()] , db : db_dependency):
    user = authenticate_user(form_data.username , form_data.password , db)

    if not user:
        raise HTTPException(status_code=401 , detail='Either username or password is incorrect')

    access_token = create_access_token(user.username , user.user_id , user.user_role,timedelta(minutes=30))

    return {'access_token' : access_token , 'token_type' : 'bearer'}


@router.get('/verify_token' , status_code=status.HTTP_200_OK)
def verify_token(user : Annotated[User , Depends(get_current_user)]):
    return{
        "id" : user.user_id,
        "username" : user.username , 
        "role" : user.user_role,
    }



