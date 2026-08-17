from typing import Optional
from pydantic import BaseModel
from datetime import datetime

# Pets
class PetBase(BaseModel):
    name: str
    species: str
    breed: str
    age: int
    weight: float
    allergies: Optional[str] = None
    photo_url: Optional[str] = None

class PetCreate(PetBase):
    pass

class Pet(PetBase):
    id: str
    owner_id: str

    class Config:
        from_attributes = True

# Symptom Reports
class SymptomReportBase(BaseModel):
    description: str
    symptoms_checklist: list[str]
    duration: str
    severity: int
    media_url: Optional[str] = None

class SymptomReportCreate(SymptomReportBase):
    pet_id: str

class SymptomReport(SymptomReportBase):
    id: str
    pet_id: str
    urgency: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

# Appointments
class AppointmentBase(BaseModel):
    doctor_id: str
    scheduled_at: Optional[datetime] = None

class AppointmentCreate(AppointmentBase):
    symptom_report_id: Optional[str] = None

class Appointment(AppointmentBase):
    id: str
    symptom_report_id: Optional[str]
    user_id: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
