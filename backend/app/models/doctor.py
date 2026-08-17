import uuid
from sqlalchemy import Column, String, Boolean, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base

class DoctorProfile(Base):
    __tablename__ = "doctor_profiles"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"))
    specialty = Column(String)
    bio = Column(String)
    license_number = Column(String)
    approved = Column(Boolean, default=False)
    rating_avg = Column(Float, default=0.0)

    user = relationship("User", back_populates="doctor_profile")
