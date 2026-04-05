"""
Pydantic schemas — request body validation & response serialization
"""

from pydantic import BaseModel, validator
from typing import Optional
from datetime import date, datetime
import re


# ── BOOKING ───────────────────────────────────────────────────────────────────

class BookingCreate(BaseModel):
    name:    str
    phone:   str
    service: str
    village: Optional[str] = None
    date:    Optional[date] = None
    message: Optional[str] = None

    @validator("phone")
    def validate_phone(cls, v):
        digits = re.sub(r"\D", "", v)
        if len(digits) < 10:
            raise ValueError("Phone number must have at least 10 digits")
        return digits[-10:]  # store last 10 digits

    @validator("name")
    def validate_name(cls, v):
        if len(v.strip()) < 2:
            raise ValueError("Name must be at least 2 characters")
        return v.strip()


class BookingOut(BaseModel):
    id:         int
    name:       str
    phone:      str
    service:    str
    village:    Optional[str]
    date:       Optional[date]
    message:    Optional[str]
    status:     str
    created_at: datetime

    class Config:
        from_attributes = True   # replaces orm_mode in Pydantic v2


# ── ENQUIRY ───────────────────────────────────────────────────────────────────

class EnquiryCreate(BaseModel):
    name:    str
    phone:   str
    message: Optional[str] = None

    @validator("phone")
    def validate_phone(cls, v):
        digits = re.sub(r"\D", "", v)
        if len(digits) < 10:
            raise ValueError("Phone number must have at least 10 digits")
        return digits[-10:]


class EnquiryOut(BaseModel):
    id:         int
    name:       str
    phone:      str
    message:    Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True
