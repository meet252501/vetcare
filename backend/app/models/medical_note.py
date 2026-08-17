import uuid
from sqlalchemy import Column, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base import Base

class MedicalNote(Base):
    __tablename__ = "medical_notes"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    appointment_id = Column(String, ForeignKey("appointments.id"))
    doctor_id = Column(String, ForeignKey("users.id"))
    private_note = Column(String)
    public_remark = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    appointment = relationship("Appointment", back_populates="medical_notes")
    doctor = relationship("User")
