"""
Database models for Jay Bhole Earthmovers
Tables: bookings, enquiries
"""

from sqlalchemy import Column, Integer, String, Date, DateTime, Text
from sqlalchemy.sql import func
from database import Base


class Booking(Base):
    __tablename__ = "bookings"

    id         = Column(Integer, primary_key=True, index=True)
    name       = Column(String(120), nullable=False)
    phone      = Column(String(15),  nullable=False, index=True)
    service    = Column(String(100), nullable=False)
    village    = Column(String(100), nullable=True)
    date       = Column(Date,        nullable=True)
    message    = Column(Text,        nullable=True)
    status     = Column(String(20),  default="new", index=True)
    # status options: new | confirmed | done | cancelled
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Enquiry(Base):
    __tablename__ = "enquiries"

    id         = Column(Integer, primary_key=True, index=True)
    name       = Column(String(120), nullable=False)
    phone      = Column(String(15),  nullable=False)
    message    = Column(Text,        nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
