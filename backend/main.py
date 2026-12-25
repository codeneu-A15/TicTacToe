import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from Routers.auth import router as AuthRouter
from Routers.game import router as GameRouter
from Routers.user import router as UserRouter


app = FastAPI()

allowed_origins = ["http://localhost:5173", "http://localhost:5174"]
frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.strip().rstrip("/"))


app.include_router(AuthRouter)
app.include_router(GameRouter)
app.include_router(UserRouter)


app.add_middleware(
    CORSMiddleware,
    allow_origins = allowed_origins,
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"]
)


@app.get('/')
async def get_app():
    return {"message" : "Hello"}


