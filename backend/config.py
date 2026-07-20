import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "yunle"
    
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./yunle.db")
    
    REDIS_HOST: str = os.getenv("REDIS_HOST", "localhost")
    REDIS_PORT: int = int(os.getenv("REDIS_PORT", 6379))
    REDIS_DB: int = int(os.getenv("REDIS_DB", 0))
    
    SECRET_KEY: str = os.getenv("SECRET_KEY")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    STOCK_UPDATE_INTERVAL: int = 5
    SYSTEM_UPDATE_INTERVAL: int = 3
    WEATHER_UPDATE_INTERVAL: int = 600
    
    class Config:
        env_file = ".env"

settings = Settings()