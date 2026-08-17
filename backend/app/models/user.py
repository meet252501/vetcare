import uuid
from sqlalchemy import Column, String, Boolean, Enum as SQLEnum, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base import Base
import enum

class UserRole(str, enum.Enum):
    user = "user"
    doctor = "doctor"
    admin = "admin"

class User(Base):
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(SQLEnum(UserRole), default=UserRole.user)
    is_active = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    pets = relationship("Pet", back_populates="owner")
    doctor_profile = relationship("DoctorProfile", back_populates="user", uselist=False)
