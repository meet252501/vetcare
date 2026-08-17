import uuid
from sqlalchemy import Column, String, ForeignKey, Enum as SQLEnum, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base import Base
import enum

class AppointmentStatus(str, enum.Enum):
    scheduled = "scheduled"
    ongoing = "ongoing"
    completed = "completed"
    cancelled = "cancelled"

class Appointment(Base):
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    symptom_report_id = Column(String, ForeignKey("symptom_reports.id"), nullable=True)
    user_id = Column(String, ForeignKey("users.id"))
    doctor_id = Column(String, ForeignKey("users.id"))
    scheduled_at = Column(DateTime, nullable=True)
    status = Column(SQLEnum(AppointmentStatus), default=AppointmentStatus.scheduled)
    created_at = Column(DateTime, default=datetime.utcnow)

    symptom_report = relationship("SymptomReport", back_populates="appointment")
    user = relationship("User", foreign_keys=[user_id])
    doctor = relationship("User", foreign_keys=[doctor_id])
    medical_notes = relationship("MedicalNote", back_populates="appointment")
    prescriptions = relationship("Prescription", back_populates="appointment")
