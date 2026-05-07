"""Backend API tests for Ozark Property Renovations"""
import io
import os
import pytest
import requests
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent.parent / ".env")
BASE_URL = os.environ['REACT_APP_BACKEND_URL'].rstrip('/') if os.environ.get('REACT_APP_BACKEND_URL') else None
if not BASE_URL:
    # fallback: read from frontend/.env
    fe = Path(__file__).parent.parent.parent / "frontend" / ".env"
    for line in fe.read_text().splitlines():
        if line.startswith("REACT_APP_BACKEND_URL="):
            BASE_URL = line.split("=", 1)[1].strip().strip('"').rstrip('/')


# --- smallest valid PNG bytes ---
PNG_BYTES = bytes.fromhex(
    "89504E470D0A1A0A0000000D49484452000000010000000108060000001F15C4"
    "890000000D49444154789C6300010000000500010D0A2DB40000000049454E44AE426082"
)


# ---- root ----
def test_root():
    r = requests.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    body = r.json()
    assert body.get("status") == "ok"


# ---- upload + files ----
@pytest.fixture(scope="module")
def uploaded_file():
    files = {"file": ("test.png", io.BytesIO(PNG_BYTES), "image/png")}
    r = requests.post(f"{BASE_URL}/api/upload", files=files, timeout=60)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "storage_path" in data
    assert data["filename"] == "test.png"
    assert data["content_type"] == "image/png"
    assert data["size"] > 0
    return data


def test_upload_png(uploaded_file):
    assert uploaded_file["storage_path"].startswith("ozark-renovations/uploads/")


def test_upload_rejects_non_image():
    files = {"file": ("bad.txt", io.BytesIO(b"hello"), "text/plain")}
    r = requests.post(f"{BASE_URL}/api/upload", files=files, timeout=30)
    assert r.status_code == 400


def test_download_file(uploaded_file):
    path = uploaded_file["storage_path"]
    r = requests.get(f"{BASE_URL}/api/files/{path}", timeout=60)
    assert r.status_code == 200
    assert r.headers.get("content-type", "").startswith("image/")
    assert len(r.content) > 0


def test_download_missing():
    r = requests.get(f"{BASE_URL}/api/files/ozark-renovations/uploads/does-not-exist.png")
    assert r.status_code == 404


# ---- leads ----
def test_create_lead_without_photos():
    payload = {
        "name": "TEST_Alice",
        "phone": "555-0100",
        "email": "alice@example.com",
        "address": "123 Oak St",
        "service": "Kitchen Remodel",
        "message": "Please quote",
    }
    r = requests.post(f"{BASE_URL}/api/leads", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == "TEST_Alice"
    assert data["status"] == "new"
    assert data["photos"] == []
    assert "id" in data and "created_at" in data


def test_create_lead_with_photos(uploaded_file):
    payload = {
        "name": "TEST_Bob",
        "phone": "555-0200",
        "address": "456 Pine Ave",
        "service": "Bathroom",
        "photos": [{
            "storage_path": uploaded_file["storage_path"],
            "filename": uploaded_file["filename"],
            "content_type": uploaded_file["content_type"],
            "size": uploaded_file["size"],
        }],
    }
    r = requests.post(f"{BASE_URL}/api/leads", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert len(data["photos"]) == 1
    assert data["photos"][0]["storage_path"] == uploaded_file["storage_path"]


def test_list_leads():
    r = requests.get(f"{BASE_URL}/api/leads", timeout=30)
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    names = [i["name"] for i in items]
    assert "TEST_Alice" in names or "TEST_Bob" in names


# ---- contractors ----
def test_create_contractor():
    payload = {
        "name": "TEST_Charlie",
        "phone": "555-0300",
        "email": "charlie@example.com",
        "trade": "Plumbing",
        "experience_years": 10,
        "location": "Springfield",
        "notes": "Available weekends",
    }
    r = requests.post(f"{BASE_URL}/api/contractors", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == "TEST_Charlie"
    assert data["trade"] == "Plumbing"
    assert data["experience_years"] == 10
    assert data["status"] == "pending"


def test_list_contractors():
    r = requests.get(f"{BASE_URL}/api/contractors", timeout=30)
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert any(i["name"] == "TEST_Charlie" for i in items)


def test_contractor_invalid_email():
    payload = {
        "name": "TEST_Bad",
        "phone": "555-0400",
        "email": "not-an-email",
        "trade": "HVAC",
        "experience_years": 1,
        "location": "X",
    }
    r = requests.post(f"{BASE_URL}/api/contractors", json=payload, timeout=30)
    assert r.status_code == 422
