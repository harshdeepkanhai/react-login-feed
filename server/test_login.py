import pytest
from fastapi.testclient import TestClient

from main import app, users, sessions
from passwords import hash_password
from throttle import failures

client = TestClient(app, base_url="https://testserver")


@pytest.fixture(autouse=True)
def one_user():
    users["jeethu"] = hash_password("correct horse")
    yield
    users.clear()
    sessions.clear()
    failures.clear()
    client.cookies.clear()


def log_in(username, password):
    return client.post("/api/login", json={"username": username, "password": password})


def test_right_password_logs_in():
    assert log_in("jeethu", "correct horse").status_code == 200


def test_wrong_password_and_unknown_user_look_the_same():
    wrong_password = log_in("jeethu", "wrong")
    unknown_user = log_in("nobody123", "wrong")
    assert wrong_password.status_code == unknown_user.status_code == 401
    assert wrong_password.json() == unknown_user.json()

def test_unknown_user_still_checks_a_password(monkeypatch):
    calls = []

    def fake_verify(stored_hash, password):
        calls.append(password)
        return False

    monkeypatch.setattr("main.verify_password", fake_verify)
    log_in("nobody123", "wrong")
    assert len(calls) == 1

def test_login_sets_a_protected_cookie():
    cookie = log_in("jeethu", "correct horse").headers["set-cookie"]
    assert "HttpOnly" in cookie
    assert "Secure" in cookie
    assert "SameSite=lax" in cookie


def test_failed_login_sets_no_cookie():
    assert "set-cookie" not in log_in("jeethu", "wrong").headers


def test_users_need_a_login():
    assert client.get("/api/users").status_code == 401


def test_made_up_session_is_rejected():
    client.cookies.set("session", "made-up")
    assert client.get("/api/users").status_code == 401


def test_logged_in_user_gets_the_users():
    log_in("jeethu", "correct horse")
    assert client.get("/api/users").status_code == 200

def test_stolen_session_stops_working_after_logout():
    log_in("jeethu", "correct horse")
    stolen = client.cookies["session"]

    client.post("/api/logout")
    client.cookies.set("session", stolen)

    assert client.get("/api/users").status_code == 401

def test_guessing_is_stopped_after_five_wrong_passwords():
    for _ in range(5):
        assert log_in("jeethu", "wrong").status_code == 401
    assert log_in("jeethu", "correct horse").status_code == 429