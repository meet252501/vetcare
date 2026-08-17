import uuid
from sqlalchemy import Column, String, Integer, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base

class Pet(Base):
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    owner_id = Column(String, ForeignKey("users.id"))
    name = Column(String, index=True)
    species = Column(String)
    breed = Column(String)
    age = Column(Integer)
    weight = Column(Float)
    allergies = Column(String)
    photo_url = Column(String, nullable=True)

    owner = relationship("User", back_populates="pets")
    symptom_reports = relationship("SymptomReport", back_populates="pet")
