import uuid
from sqlalchemy import Column, String, Integer, ForeignKey, Enum as SQLEnum, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base import Base
import enum

class UrgencyLevel(str, enum.Enum):
    routine = "routine"
    urgent = "urgent"
    emergency = "emergency"

class ReportStatus(str, enum.Enum):
    pending = "pending"
    accepted = "accepted"
    in_progress = "in_progress"
    closed = "closed"

class SymptomReport(Base):
    __tablename__ = "symptom_reports"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    pet_id = Column(String, ForeignKey("pets.id"))
    description = Column(String)
    symptoms_checklist = Column(JSON) # Array of symptom tags
    duration = Column(String)
    severity = Column(Integer)
    media_url = Column(String, nullable=True)
    urgency = Column(SQLEnum(UrgencyLevel), default=UrgencyLevel.routine)
    status = Column(SQLEnum(ReportStatus), default=ReportStatus.pending)
    created_at = Column(DateTime, default=datetime.utcnow)

    pet = relationship("Pet", back_populates="symptom_reports")
    appointment = relationship("Appointment", back_populates="symptom_report", uselist=False)
