import uuid
from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base

class Prescription(Base):
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    appointment_id = Column(String, ForeignKey("appointments.id"))
    medicine_name = Column(String)
    dosage = Column(String)
    duration = Column(String)
    instructions = Column(String)

    appointment = relationship("Appointment", back_populates="prescriptions")
