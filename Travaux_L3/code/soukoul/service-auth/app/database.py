from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from .config import settings


# Using async engine with pymysql is not always supported; use sync SQLAlchemy for simplicity
engine = create_async_engine(settings.DATABASE_URL.replace('mysql+pymysql', 'mysql+aiomysql'), echo=False)
AsyncSessionLocal = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


async def get_db() -> AsyncSession:
    async with AsyncSessionLocal() as session:
        yield session
