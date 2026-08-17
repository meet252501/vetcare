import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, Float, Integer, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from backend.app.db.session import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(20), default="user", nullable=False)  # user, doctor, admin
    is_active = Column(Boolean, default=True)  # user presence or doctor availability
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    doctor_profile = relationship("DoctorProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    pets = relationship("Pet", back_populates="owner", cascade="all, delete-orphan")
    appointments_as_user = relationship("Appointment", foreign_keys="[Appointment.user_id]", back_populates="user")
    appointments_as_doctor = relationship("Appointment", foreign_keys="[Appointment.doctor_id]", back_populates="doctor")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")

class DoctorProfile(Base):
    __tablename__ = "doctor_profiles"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    specialty = Column(String(100), default="General Veterinary Medicine")
    bio = Column(Text, default="")
    license_number = Column(String(100), default="")
    approved = Column(Boolean, default=False)
    rating_avg = Column(Float, default=5.0)

    user = relationship("User", back_populates="doctor_profile")

class Pet(Base):
    __tablename__ = "pets"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    owner_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    name = Column(String(100), nullable=False)
    species = Column(String(50), nullable=False)
    breed = Column(String(100), default="")
    age = Column(Integer, default=1)
    weight = Column(Float, default=5.0)
    allergies = Column(Text, default="None")
    photo_url = Column(String(255), default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="pets")
    symptom_reports = relationship("SymptomReport", back_populates="pet", cascade="all, delete-orphan")

class SymptomReport(Base):
    __tablename__ = "symptom_reports"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    pet_id = Column(String(36), ForeignKey("pets.id", ondelete="CASCADE"), nullable=False)
    description = Column(Text, nullable=False)
    symptoms_checklist = Column(JSON, default=list)  # list of strings
    duration = Column(String(50), default="1-2 days")
    severity = Column(Integer, default=5)  # 1 to 10
    media_url = Column(String(255), nullable=True)
    urgency = Column(String(20), default="routine")  # routine, urgent, emergency
    status = Column(String(20), default="pending")  # pending, accepted, in_progress, closed
    created_at = Column(DateTime, default=datetime.utcnow)

    pet = relationship("Pet", back_populates="symptom_reports")
    appointment = relationship("Appointment", back_populates="symptom_report", uselist=False)

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    symptom_report_id = Column(String(36), ForeignKey("symptom_reports.id", ondelete="SET NULL"), nullable=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    doctor_id = Column(String(36), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    scheduled_at = Column(DateTime, nullable=True)
    status = Column(String(20), default="scheduled")  # scheduled, ongoing, completed, cancelled
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", foreign_keys=[user_id], back_populates="appointments_as_user")
    doctor = relationship("User", foreign_keys=[doctor_id], back_populates="appointments_as_doctor")
    symptom_report = relationship("SymptomReport", back_populates="appointment")
    medical_notes = relationship("MedicalNote", back_populates="appointment", cascade="all, delete-orphan")
    prescriptions = relationship("Prescription", back_populates="appointment", cascade="all, delete-orphan")
    reviews = relationship("Review", back_populates="appointment", cascade="all, delete-orphan")

class MedicalNote(Base):
    __tablename__ = "medical_notes"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    appointment_id = Column(String(36), ForeignKey("appointments.id", ondelete="CASCADE"), nullable=False)
    doctor_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    private_note = Column(Text, default="")
    public_remark = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    appointment = relationship("Appointment", back_populates="medical_notes")

class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    appointment_id = Column(String(36), ForeignKey("appointments.id", ondelete="CASCADE"), nullable=False)
    medicine_name = Column(String(150), nullable=False)
    dosage = Column(String(100), nullable=False)
    duration = Column(String(100), nullable=False)
    instructions = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    appointment = relationship("Appointment", back_populates="prescriptions")

class Review(Base):
    __tablename__ = "reviews"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    appointment_id = Column(String(36), ForeignKey("appointments.id", ondelete="CASCADE"), nullable=False)
    rating = Column(Integer, default=5)
    comment = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    appointment = relationship("Appointment", back_populates="reviews")

class Inventory(Base):
    __tablename__ = "inventory"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    item_name = Column(String(150), nullable=False)
    quantity = Column(Integer, default=0)
    unit = Column(String(50), default="bottles")
    reorder_threshold = Column(Integer, default=10)

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    type = Column(String(50), default="info")
    message = Column(Text, nullable=False)
    read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="notifications")
