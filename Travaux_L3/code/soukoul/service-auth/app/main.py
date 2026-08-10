import asyncio
from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select, insert
from sqlalchemy.exc import IntegrityError

from .config import settings
from .database import engine
from .models import users
from .schemas import UserCreate, UserOut, Token
from .auth import get_password_hash, verify_password, create_access_token, get_current_user

app = FastAPI(title="Soukoul - Auth Service")


@app.on_event("startup")
async def startup_event():
    # Optionally initialize DB via init.sql located at repo root
    if settings.INIT_DB_FROM_SQL:
        import os
        root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
        sql_path = os.path.join(root, 'init.sql')
        if os.path.exists(sql_path):
            from sqlalchemy import text
            content = open(sql_path, 'r').read()
            async with engine.begin() as conn:
                # execute statements one by one
                for stmt in content.split(';'):
                    s = stmt.strip()
                    if s:
                        await conn.execute(text(s))
    # ensure connection works
    try:
        async with engine.connect() as conn:
            await conn.execute(select(1))
    except Exception as e:
        print('DB connection failed:', e)


@app.post('/register', response_model=UserOut)
async def register(user: UserCreate):
    hashed = get_password_hash(user.password)
    query = insert(users).values(
        email=user.email,
        hashed_password=hashed,
        first_name=user.first_name,
        last_name=user.last_name,
    )
    try:
        async with engine.begin() as conn:
            result = await conn.execute(query)
            uid = result.lastrowid
            row = await conn.execute(select(users).where(users.c.id == uid))
            rec = row.first()
            return dict(rec._mapping)
    except IntegrityError:
        raise HTTPException(status_code=400, detail="User already exists")


@app.post('/login', response_model=Token)
async def login(form: UserCreate):
    async with engine.connect() as conn:
        row = await conn.execute(select(users).where(users.c.email == form.email))
        rec = row.first()
        if not rec:
            raise HTTPException(status_code=400, detail='Invalid credentials')
        if not verify_password(form.password, rec.hashed_password):
            raise HTTPException(status_code=400, detail='Invalid credentials')
    token = create_access_token({"sub": rec.email, "id": rec.id})
    return {"access_token": token, "token_type": "bearer"}


@app.get('/me', response_model=UserOut)
async def me(current: dict = Depends(get_current_user)):
    # Fetch user from DB by id or email
    async with engine.connect() as conn:
        if current.get('id'):
            row = await conn.execute(select(users).where(users.c.id == int(current['id'])))
        else:
            row = await conn.execute(select(users).where(users.c.email == current.get('email')))
        rec = row.first()
        if not rec:
            raise HTTPException(status_code=404, detail='User not found')
        return dict(rec._mapping)
