import secrets
from fastapi import FastAPI, HTTPException, Request, Response, Cookie, Depends
from pydantic import BaseModel, Field
from typing import Annotated
from throttle import failures, is_blocked, record_failure

from passwords import hash_password, verify_password

app = FastAPI()

PEOPLE = [
    {"id": 1, "name": "Asha Verma", "email": "asha@example.com", "address": {"city": "Ranchi"}},
    {"id": 2, "name": "Kabir", "email": "kabir@example.com", "address": {"city": "Pune"}},
]

# username -> password hash. Moves to a database later.
users: dict[str, str] = {}

# session token -> username
sessions: dict[str, str] = {}

# Checked when the user does not exist, so both cases take the same time.
DUMMY_HASH = hash_password(secrets.token_urlsafe(32))


class LoginRequest(BaseModel):
    username: str = Field(min_length=1, max_length=64)
    password: str = Field(min_length=1, max_length=128)


@app.post("/api/login")
def login(body: LoginRequest, request: Request,response: Response) -> dict[str, str]:
    key = (request.client.host, body.username)
    if is_blocked(key):
        raise HTTPException(status_code=429, detail="Too many attempts. Please try again later.")

    stored_hash = users.get(body.username, DUMMY_HASH)
    if not verify_password(stored_hash, body.password):
        record_failure(key)
        raise HTTPException(status_code=401, detail="Invalid username or password")
    failures.pop(key, None)
    token = secrets.token_urlsafe(32)
    sessions[token] = body.username
    response.set_cookie(
        "session",
        token,
        max_age=8 * 60 * 60,
        httponly=True,
        secure=True,
        samesite="lax",
    )
    return {"username": body.username}

def current_user(session: Annotated[str | None, Cookie()] = None) -> str:
    username = sessions.get(session) if session else None
    if username is None:
        raise HTTPException(status_code=401, detail="Please log in")
    return username


@app.get("/api/users")
def list_users(username: Annotated[str, Depends(current_user)]) -> list[dict]:
    return PEOPLE

@app.post("/api/logout", status_code=204)
def logout(response: Response, session: Annotated[str | None, Cookie()] = None) -> None:
    if session:
        sessions.pop(session, None)
    response.delete_cookie("session", httponly=True, secure=True, samesite="lax")