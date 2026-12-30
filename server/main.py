import secrets
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from passwords import hash_password, verify_password

app = FastAPI()

# username -> password hash. Moves to a database later.
users: dict[str, str] = {}

# Checked when the user does not exist, so both cases take the same time.
DUMMY_HASH = hash_password(secrets.token_urlsafe(32))


class LoginRequest(BaseModel):
    username: str = Field(min_length=1, max_length=64)
    password: str = Field(min_length=1, max_length=128)


@app.post("/api/login")
def login(body: LoginRequest) -> dict[str, str]:
    stored_hash = users.get(body.username, DUMMY_HASH)
    if not verify_password(stored_hash, body.password):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return {"username": body.username}