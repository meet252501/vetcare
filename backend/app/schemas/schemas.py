from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List, Any
from datetime import datetime

# --- Auth & User Schemas ---
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "user"  # "user", "doctor", "admin"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class DoctorProfileCreate(BaseModel):
    specialty: str = "General Veterinary Medicine"
    bio: str = ""
    license_number: str = ""

class DoctorProfileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    specialty: str
    bio: str
    license_number: str
    approved: bool
    rating_avg: float

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    email: str
    role: str
    is_active: bool
    created_at: datetime
    doctor_profile: Optional[DoctorProfileResponse] = None

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class UserUpdate(BaseModel):
    name: Optional[str] = None
    is_active: Optional[bool] = None

class DoctorStatusUpdate(BaseModel):
    is_active: bool

# --- Pet Schemas ---
class PetCreate(BaseModel):
    name: str
    species: str
    breed: Optional[str] = ""
    age: Optional[int] = 1
    weight: Optional[float] = 5.0
    allergies: Optional[str] = "None"
    photo_url: Optional[str] = ""

class PetUpdate(BaseModel):
    name: Optional[str] = None
    species: Optional[str] = None
    breed: Optional[str] = None
    age: Optional[int] = None
    weight: Optional[float] = None
    allergies: Optional[str] = None
    photo_url: Optional[str] = None

class PetResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    owner_id: str
    name: str
    species: str
    breed: str
    age: int
    weight: float
    allergies: str
    photo_url: str
    created_at: datetime

# --- Symptom Report Schemas ---
class SymptomReportCreate(BaseModel):
    pet_id: str
    description: str
    symptoms_checklist: List[str] = []
    duration: str = "1-2 days"
    severity: int = Field(5, ge=1, le=10)
    media_url: Optional[str] = None

class SymptomReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    pet_id: str
    pet_name: Optional[str] = None
    pet_species: Optional[str] = None
    pet_breed: Optional[str] = None
    pet_age: Optional[int] = None
    owner_name: Optional[str] = None
    owner_id: Optional[str] = None
    description: str
    symptoms_checklist: List[str]
    duration: str
    severity: int
    media_url: Optional[str] = None
    urgency: str
    status: str
    created_at: datetime

# --- Appointment Schemas ---
class AppointmentCreate(BaseModel):
    pet_id: Optional[str] = None
    doctor_id: Optional[str] = None
    symptom_report_id: Optional[str] = None
    scheduled_at: Optional[datetime] = None

class PrescriptionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    appointment_id: str
    medicine_name: str
    dosage: str
    duration: str
    instructions: str
    created_at: datetime

class MedicalNoteResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    appointment_id: str
    doctor_id: str
    private_note: Optional[str] = None
    public_remark: Optional[str] = None
    created_at: datetime

class ReviewResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    appointment_id: str
    rating: int
    comment: str
    created_at: datetime

class AppointmentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    symptom_report_id: Optional[str]
    user_id: str
    doctor_id: Optional[str]
    user_name: Optional[str] = None
    doctor_name: Optional[str] = None
    pet_name: Optional[str] = None
    scheduled_at: Optional[datetime]
    status: str
    created_at: datetime
    symptom_report: Optional[SymptomReportResponse] = None
    medical_notes: List[MedicalNoteResponse] = []
    prescriptions: List[PrescriptionResponse] = []
    reviews: List[ReviewResponse] = []

class AppointmentStatusUpdate(BaseModel):
    status: str

# --- Notes & Prescriptions Schemas ---
class MedicalNoteCreate(BaseModel):
    private_note: Optional[str] = ""
    public_remark: Optional[str] = ""

class PrescriptionCreate(BaseModel):
    medicine_name: str
    dosage: str
    duration: str
    instructions: Optional[str] = ""

class ReviewCreate(BaseModel):
    rating: int = Field(5, ge=1, le=5)
    comment: Optional[str] = ""

# --- Inventory Schemas ---
class InventoryCreate(BaseModel):
    item_name: str
    quantity: int = 0
    unit: str = "bottles"
    reorder_threshold: int = 10

class InventoryUpdate(BaseModel):
    item_name: Optional[str] = None
    quantity: Optional[int] = None
    unit: Optional[str] = None
    reorder_threshold: Optional[int] = None

class InventoryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    item_name: str
    quantity: int
    unit: str
    reorder_threshold: int

# --- Notification Schemas ---
class NotificationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    type: str
    message: str
    read: bool
    created_at: datetime
