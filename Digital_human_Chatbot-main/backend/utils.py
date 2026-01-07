import os
from pathlib import Path
from datetime import datetime, timedelta
from jose import jwt

# Try to load a .env file located at the repository root (parent of `backend/`).
try:
    from dotenv import load_dotenv
except ImportError:
    load_dotenv = None

if load_dotenv:
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if env_path.exists():
        load_dotenv(dotenv_path=env_path)

SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY environment variable is not set")

ALGORITHM = "HS256"

def create_access_token(data: dict, expires_minutes: int = 60):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=expires_minutes)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

import os
from google import genai

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def chat_with_gemini(message: str) -> str:
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=message
    )
    return response.text
