import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "smart-health-blockchain-secret-key-2026")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "jwt-health-token-secret-hyderabad-academic")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
    DATABASE_PATH = os.path.join(os.path.dirname(__file__), "database", "health.db")
    BLOCKCHAIN_DIFFICULTY = 2
