from datetime import datetime, timedelta, timezone
from typing import Optional

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.config import settings

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

# In-memory user store (demo only)
FAKE_USERS_DB: dict[str, str] = {
    settings.demo_username: pwd_context.hash(settings.demo_password),
}


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def authenticate_user(username: str, password: str) -> bool:
    hashed = FAKE_USERS_DB.get(username)
    if not hashed:
        return False
    return verify_password(password, hashed)


def _create_token(data: dict, expire_seconds: int) -> str:
    payload = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(seconds=expire_seconds)
    payload.update({"exp": expire})
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm)


def create_access_token(username: str) -> str:
    return _create_token(
        {"sub": username, "type": "access"},
        settings.access_token_expire_seconds,
    )


def create_refresh_token(username: str) -> str:
    return _create_token(
        {"sub": username, "type": "refresh"},
        settings.refresh_token_expire_seconds,
    )


def decode_token(token: str) -> Optional[dict]:
    try:
        payload = jwt.decode(
            token, settings.secret_key, algorithms=[settings.algorithm]
        )
        return payload
    except JWTError:
        return None
