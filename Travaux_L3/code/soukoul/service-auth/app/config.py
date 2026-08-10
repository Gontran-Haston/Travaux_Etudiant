from pydantic import BaseModel
from dotenv import load_dotenv
import os


class Settings(BaseModel):
    DATABASE_URL: str = "mysql+pymysql://root:password@localhost:3306/soukoul_dev"
    JWT_SECRET: str = "CHANGE_ME"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24
    INIT_DB_FROM_SQL: bool = True


def _load_settings() -> Settings:
    load_dotenv()
    # Read raw env values and coerce types where necessary
    db = os.getenv("DATABASE_URL", Settings.__fields__["DATABASE_URL"].default)
    jwt = os.getenv("JWT_SECRET", Settings.__fields__["JWT_SECRET"].default)
    exp = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", Settings.__fields__["ACCESS_TOKEN_EXPIRE_MINUTES"].default))
    init_db = os.getenv("INIT_DB_FROM_SQL", str(Settings.__fields__["INIT_DB_FROM_SQL"].default))
    init_bool = str(init_db).lower() in ("1", "true", "yes")
    return Settings(DATABASE_URL=db, JWT_SECRET=jwt, ACCESS_TOKEN_EXPIRE_MINUTES=exp, INIT_DB_FROM_SQL=init_bool)


settings = _load_settings()
