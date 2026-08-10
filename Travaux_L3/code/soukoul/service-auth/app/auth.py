from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta
from .config import settings
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from typing import Optional

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Backup context in case bcrypt backend is unavailable or raises errors
fallback_context = CryptContext(schemes=["sha256_crypt"], deprecated="auto")


def verify_password(plain_password, hashed_password):
    # bcrypt has a 72-byte input limit; truncate bytes to avoid ValueError
    if isinstance(plain_password, str):
        pb = plain_password.encode('utf-8')[:72]
        try:
            plain_password = pb.decode('utf-8', errors='ignore')
        except Exception:
            plain_password = pb.decode('latin-1', errors='ignore')
    try:
        return pwd_context.verify(plain_password, hashed_password)
    except Exception:
        # fallback verification (different scheme)
        try:
            return fallback_context.verify(plain_password, hashed_password)
        except Exception:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")


def get_password_hash(password):
    # bcrypt input limit: 72 bytes. Truncate to avoid backend errors.
    if isinstance(password, str):
        pb = password.encode('utf-8')[:72]
        try:
            password = pb.decode('utf-8', errors='ignore')
        except Exception:
            password = pb.decode('latin-1', errors='ignore')
    try:
        return pwd_context.hash(password)
    except Exception:
        # fallback to sha256_crypt if bcrypt backend fails
        return fallback_context.hash(password)


def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    encoded = jwt.encode(to_encode, settings.JWT_SECRET, algorithm="HS256")
    return encoded


def decode_access_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=["HS256"])
        return payload
    except Exception:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")


async def get_current_user(token: str = Depends(oauth2_scheme)) -> dict:
    payload = decode_access_token(token)
    # minimal contract: return dict with id and sub/email
    return {"id": payload.get("id"), "email": payload.get("sub")}
