"""
Jay Bhole Earthmovers — Backend API
Stack: FastAPI + SQLite (via SQLAlchemy)
Free deployment: Render.com (Web Service, Python 3.11)
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import Optional, List
from datetime import date
import os

from database import engine, SessionLocal, Base
import models
import schemas

# Create all tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Jay Bhole Earthmovers API",
    description="Booking & enquiry management for Jay Bhole Earthmovers",
    version="1.0.0",
)

# ── CORS ─────────────────────────────────────────────────────────────────────
# Add your Vercel frontend URL here after deploying
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── DB Dependency ─────────────────────────────────────────────────────────────
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ── HEALTH CHECK ──────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"status": "ok", "message": "Jay Bhole Earthmovers API is running 🚩"}

@app.get("/health")
def health():
    return {"status": "healthy"}

# ── BOOKINGS ──────────────────────────────────────────────────────────────────

@app.post("/api/bookings", response_model=schemas.BookingOut, status_code=201)
def create_booking(booking: schemas.BookingCreate, db: Session = Depends(get_db)):
    """Save a new service booking from the website form."""
    db_booking = models.Booking(
        name    = booking.name.strip(),
        phone   = booking.phone.strip(),
        service = booking.service,
        village = booking.village,
        date    = booking.date,
        message = booking.message,
        status  = "new",
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking


@app.get("/api/bookings", response_model=List[schemas.BookingOut])
def list_bookings(
    status: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    """List all bookings. Filter by status: new | confirmed | done | cancelled."""
    query = db.query(models.Booking)
    if status:
        query = query.filter(models.Booking.status == status)
    return query.order_by(models.Booking.created_at.desc()).offset(skip).limit(limit).all()


@app.get("/api/bookings/{booking_id}", response_model=schemas.BookingOut)
def get_booking(booking_id: int, db: Session = Depends(get_db)):
    """Get a single booking by ID."""
    booking = db.query(models.Booking).filter(models.Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking


@app.patch("/api/bookings/{booking_id}/status")
def update_status(booking_id: int, status: str, db: Session = Depends(get_db)):
    """Update booking status: new | confirmed | done | cancelled."""
    allowed = {"new", "confirmed", "done", "cancelled"}
    if status not in allowed:
        raise HTTPException(status_code=400, detail=f"Status must be one of {allowed}")
    booking = db.query(models.Booking).filter(models.Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    booking.status = status
    db.commit()
    db.refresh(booking)
    return {"id": booking.id, "status": booking.status}


@app.delete("/api/bookings/{booking_id}", status_code=204)
def delete_booking(booking_id: int, db: Session = Depends(get_db)):
    """Delete a booking."""
    booking = db.query(models.Booking).filter(models.Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    db.delete(booking)
    db.commit()

# ── ENQUIRIES ─────────────────────────────────────────────────────────────────

@app.post("/api/enquiries", response_model=schemas.EnquiryOut, status_code=201)
def create_enquiry(enquiry: schemas.EnquiryCreate, db: Session = Depends(get_db)):
    """Save a general enquiry/contact message."""
    db_enq = models.Enquiry(
        name    = enquiry.name.strip(),
        phone   = enquiry.phone.strip(),
        message = enquiry.message,
    )
    db.add(db_enq)
    db.commit()
    db.refresh(db_enq)
    return db_enq


@app.get("/api/enquiries", response_model=List[schemas.EnquiryOut])
def list_enquiries(db: Session = Depends(get_db)):
    return db.query(models.Enquiry).order_by(models.Enquiry.created_at.desc()).all()


# ── STATS ─────────────────────────────────────────────────────────────────────

@app.get("/api/stats")
def get_stats(db: Session = Depends(get_db)):
    """Quick dashboard numbers."""
    total    = db.query(models.Booking).count()
    new      = db.query(models.Booking).filter(models.Booking.status == "new").count()
    done     = db.query(models.Booking).filter(models.Booking.status == "done").count()
    enquiries = db.query(models.Enquiry).count()
    return {
        "total_bookings": total,
        "new_bookings":   new,
        "completed":      done,
        "enquiries":      enquiries,
    }
