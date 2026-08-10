from sqlalchemy import Table, Column, Integer, String, Boolean, Enum, MetaData, TIMESTAMP

metadata = MetaData()

users = Table(
    "users",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("email", String(255), unique=True, nullable=False),
    Column("hashed_password", String(255), nullable=False),
    Column("first_name", String(100)),
    Column("last_name", String(100)),
    Column("role", Enum("STUDENT", "TEACHER", "ADMIN"), default="STUDENT"),
    Column("is_active", Boolean, default=True),
    Column("created_at", TIMESTAMP),
    Column("updated_at", TIMESTAMP),
)
