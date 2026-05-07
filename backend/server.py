from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Header, Query, Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
import uuid
import requests
import resend
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFY_EMAIL = os.environ.get('NOTIFY_EMAIL', 'silentwealth108@gmail.com')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# Object Storage
STORAGE_URL = "https://integrations.emergentagent.com/objstore/api/v1/storage"
EMERGENT_KEY = os.environ.get("EMERGENT_LLM_KEY", "")
APP_NAME = "ozark-renovations"
storage_key: Optional[str] = None

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

logger = logging.getLogger(__name__)


def init_storage():
    global storage_key
    if storage_key:
        return storage_key
    if not EMERGENT_KEY:
        raise RuntimeError("EMERGENT_LLM_KEY is not set")
    resp = requests.post(f"{STORAGE_URL}/init", json={"emergent_key": EMERGENT_KEY}, timeout=30)
    resp.raise_for_status()
    storage_key = resp.json()["storage_key"]
    return storage_key


def put_object(path: str, data: bytes, content_type: str) -> dict:
    key = init_storage()
    resp = requests.put(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key, "Content-Type": content_type},
        data=data, timeout=120,
    )
    resp.raise_for_status()
    return resp.json()


def get_object(path: str):
    key = init_storage()
    resp = requests.get(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key}, timeout=60,
    )
    resp.raise_for_status()
    return resp.content, resp.headers.get("Content-Type", "application/octet-stream")


# -------- Models --------
class PhotoRef(BaseModel):
    model_config = ConfigDict(extra="ignore")
    storage_path: str
    filename: str
    content_type: str
    size: int


class LeadCreate(BaseModel):
    name: str
    phone: str
    email: Optional[EmailStr] = None
    address: str
    service: str
    message: Optional[str] = ""
    photos: List[PhotoRef] = []


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    address: str
    service: str
    message: Optional[str] = ""
    photos: List[PhotoRef] = []
    status: str = "new"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContractorCreate(BaseModel):
    name: str
    phone: str
    email: EmailStr
    trade: str
    experience_years: int
    location: str
    notes: Optional[str] = ""


class Contractor(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: str
    trade: str
    experience_years: int
    location: str
    notes: Optional[str] = ""
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class UploadResp(BaseModel):
    storage_path: str
    filename: str
    content_type: str
    size: int


# -------- Email Helpers --------
async def send_email_async(to_email: str, subject: str, html: str) -> dict:
    if not RESEND_API_KEY:
        logger.info(f"[EMAIL STUB] to={to_email} subject={subject}")
        return {"status": "stubbed"}
    params = {
        "from": SENDER_EMAIL,
        "to": [to_email],
        "subject": subject,
        "html": html,
    }
    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        return {"status": "success", "id": result.get("id")}
    except Exception as e:
        logger.error(f"Email failed: {e}")
        return {"status": "error", "error": str(e)}


def lead_email_html(lead: Lead) -> str:
    photo_list = "".join(
        f'<li style="margin:4px 0;font-family:Arial,sans-serif;color:#4B5563;">{p.filename} ({p.size} bytes)</li>'
        for p in lead.photos
    )
    return f"""
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#FAFAFA;">
      <h2 style="color:#064E3B;border-bottom:2px solid #D4AF37;padding-bottom:12px;">New Quote Request</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Name:</td><td style="padding:8px;">{lead.name}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Phone:</td><td style="padding:8px;">{lead.phone}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Email:</td><td style="padding:8px;">{lead.email or 'N/A'}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Address:</td><td style="padding:8px;">{lead.address}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Service:</td><td style="padding:8px;">{lead.service}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Message:</td><td style="padding:8px;">{lead.message or 'N/A'}</td></tr>
      </table>
      <h3 style="color:#064E3B;margin-top:20px;">Photos ({len(lead.photos)})</h3>
      <ul>{photo_list or '<li style="color:#9CA3AF;">None attached</li>'}</ul>
      <p style="color:#9CA3AF;font-size:12px;margin-top:24px;">Received {lead.created_at}</p>
    </div>
    """


def contractor_email_html(c: Contractor) -> str:
    return f"""
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#FAFAFA;">
      <h2 style="color:#064E3B;border-bottom:2px solid #D4AF37;padding-bottom:12px;">New Contractor Signup</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Name:</td><td style="padding:8px;">{c.name}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Phone:</td><td style="padding:8px;">{c.phone}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Email:</td><td style="padding:8px;">{c.email}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Trade:</td><td style="padding:8px;">{c.trade}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Experience:</td><td style="padding:8px;">{c.experience_years} years</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Location:</td><td style="padding:8px;">{c.location}</td></tr>
        <tr><td style="padding:8px;color:#4B5563;font-weight:bold;">Notes:</td><td style="padding:8px;">{c.notes or 'N/A'}</td></tr>
      </table>
      <p style="color:#9CA3AF;font-size:12px;margin-top:24px;">Received {c.created_at}</p>
    </div>
    """


# -------- Routes --------
@api_router.get("/")
async def root():
    return {"message": "Ozark Property Renovations API", "status": "ok"}


@api_router.post("/upload", response_model=UploadResp)
async def upload_file(file: UploadFile = File(...)):
    ext = file.filename.split(".")[-1].lower() if "." in file.filename else "bin"
    if ext not in {"jpg", "jpeg", "png", "webp", "gif", "heic", "heif"}:
        raise HTTPException(status_code=400, detail="Only image uploads are allowed")
    data = await file.read()
    if len(data) > 15 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large (max 15MB)")
    path = f"{APP_NAME}/uploads/{uuid.uuid4()}.{ext}"
    content_type = file.content_type or "application/octet-stream"
    try:
        result = put_object(path, data, content_type)
    except Exception as e:
        logger.error(f"Upload failed: {e}")
        raise HTTPException(status_code=500, detail="Upload failed")
    doc = {
        "id": str(uuid.uuid4()),
        "storage_path": result["path"],
        "filename": file.filename,
        "content_type": content_type,
        "size": result["size"],
        "is_deleted": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.files.insert_one(doc)
    return UploadResp(
        storage_path=result["path"],
        filename=file.filename,
        content_type=content_type,
        size=result["size"],
    )


@api_router.get("/files/{path:path}")
async def download_file(path: str):
    record = await db.files.find_one({"storage_path": path, "is_deleted": False}, {"_id": 0})
    if not record:
        raise HTTPException(status_code=404, detail="File not found")
    try:
        data, content_type = get_object(path)
    except Exception as e:
        logger.error(f"Download failed: {e}")
        raise HTTPException(status_code=500, detail="Download failed")
    return Response(content=data, media_type=record.get("content_type", content_type))


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc["photos"] = [p for p in doc["photos"]]
    await db.leads.insert_one(doc)
    # Send notification email (non-blocking in background)
    asyncio.create_task(send_email_async(
        NOTIFY_EMAIL,
        f"New Quote Request: {lead.name} — {lead.service}",
        lead_email_html(lead),
    ))
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads():
    items = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return items


@api_router.post("/contractors", response_model=Contractor)
async def create_contractor(payload: ContractorCreate):
    c = Contractor(**payload.model_dump())
    doc = c.model_dump()
    await db.contractors.insert_one(doc)
    asyncio.create_task(send_email_async(
        NOTIFY_EMAIL,
        f"New Contractor Signup: {c.name} — {c.trade}",
        contractor_email_html(c),
    ))
    return c


@api_router.get("/contractors", response_model=List[Contractor])
async def list_contractors():
    items = await db.contractors.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return items


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)


@app.on_event("startup")
async def on_startup():
    try:
        init_storage()
        logger.info("Object storage initialized")
    except Exception as e:
        logger.error(f"Object storage init failed: {e}")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
