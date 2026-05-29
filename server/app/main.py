from fastapi import FastAPI

from starlette.middleware.sessions import SessionMiddleware

from fastapi.middleware.cors import CORSMiddleware

from app.config.database import engine, Base

from app.routes.drive import router as drive_router
from app.routes.auth_routes import router as auth_router
from app.routes.user_routes import router as user_router
from app.routes.query_routes import router as query_router
from app.routes.ai_chat_routes import (
    router as ai_chat_router
)

from app.routes.vector_routes import (
    router as vector_router
)


Base.metadata.create_all(bind=engine)

app = FastAPI()

# SESSION MIDDLEWARE
app.add_middleware(
    SessionMiddleware,
    secret_key="authsphere_secret_key"
)


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ROUTES
app.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"]
)

app.include_router(vector_router)

app.include_router(drive_router)

app.include_router(query_router)

app.include_router(ai_chat_router)

app.include_router(
    user_router,
    prefix="/users",
    tags=["Users"]
)


@app.get("/")
def root():
    return {
        "message": "AuthSphere Backend Running"
    }