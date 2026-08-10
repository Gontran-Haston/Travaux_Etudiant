import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.mark.skipif(True, reason="requires DB available and may mutate data")
def test_register_login_smoke():
    client = TestClient(app)
    payload = {
        "email": "testuser@example.com",
        "password": "secret123",
        "first_name": "Test",
        "last_name": "User"
    }
    r = client.post('/register', json=payload)
    assert r.status_code in (200, 201, 400)
    # If registered, try login
    r2 = client.post('/login', json={"email": payload['email'], "password": payload['password']})
    assert r2.status_code in (200, 400)
