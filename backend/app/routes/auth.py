from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.config import settings
from app.models import AccessTokenResponse, LoginRequest, RefreshRequest, TokenResponse
from app.security import (
    authenticate_user,
    create_access_token,
    create_refresh_token,
    decode_token,
)

router = APIRouter(prefix="/auth", tags=["auth"])
bearer_scheme = HTTPBearer()


@router.post("/login", response_model=TokenResponse)
def login(body: LoginRequest):
    """
    Authenticate with username and password.

    Returns an access token (valid for 300 s) and a refresh token (valid for 24 h).
    """
    if not authenticate_user(body.username, body.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return TokenResponse(
        access_token=create_access_token(body.username),
        refresh_token=create_refresh_token(body.username),
        expires_in=settings.access_token_expire_seconds,
    )


@router.post("/refresh", response_model=AccessTokenResponse)
def refresh(body: RefreshRequest):
    """
    Exchange a valid refresh token for a new access token.
    """
    payload = decode_token(body.refresh_token)
    if payload is None or payload.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    username: str = payload.get("sub", "")
    return AccessTokenResponse(
        access_token=create_access_token(username),
        expires_in=settings.access_token_expire_seconds,
    )


@router.get("/me")
def me(credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)):
    """
    Return the currently authenticated user's information.

    Requires a valid Bearer access token in the Authorization header.
    """
    payload = decode_token(credentials.credentials)
    if payload is None or payload.get("type") != "access":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return {"username": payload.get("sub"), "token_type": "access"}
