import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "VetCare API"
    API_V1_STR: str = "/api/v1"
    
    # SQLite for MVP
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./vetcare.db"
    
    SECRET_KEY: str = "super-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30 * 24 * 60 # 30 days for MVP

settings = Settings()
