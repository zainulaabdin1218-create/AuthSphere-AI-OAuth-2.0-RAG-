from fastapi import APIRouter, Request

from app.controllers.auth_controller import (
    google_login,
    google_callback
)

router = APIRouter()


@router.get("/google")
async def login(request: Request):
    return await google_login(request)


@router.get("/callback")
async def callback(request: Request):
    return await google_callback(request)