from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from backend.app.db.session import get_db
from backend.app.models.models import User, DoctorProfile
from backend.app.schemas.schemas import DoctorProfileCreate, DoctorProfileResponse, DoctorStatusUpdate, UserResponse
from backend.app.api.deps import get_current_user, get_current_admin, get_current_active_doctor
from backend.app.api.v1.ws import manager

router = APIRouter()

@router.get("", response_model=List[UserResponse])
def get_doctors(
    specialty: Optional[str] = None,
    approved_only: bool = True,
    db: Session = Depends(get_db)
):
    query = db.query(User).join(DoctorProfile).filter(User.role == "doctor")
    if approved_only:
        query = query.filter(DoctorProfile.approved == True)
    if specialty:
        query = query.filter(DoctorProfile.specialty.ilike(f"%{specialty}%"))
    return query.all()

@router.get("/{doctor_id}", response_model=UserResponse)
def get_doctor_by_id(doctor_id: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == doctor_id, User.role == "doctor").first()
    if not user:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return user

@router.post("/apply", response_model=DoctorProfileResponse)
def apply_as_doctor(
    profile_in: DoctorProfileCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    current_user.role = "doctor"
    profile = db.query(DoctorProfile).filter(DoctorProfile.user_id == current_user.id).first()
    if not profile:
        profile = DoctorProfile(
            user_id=current_user.id,
            specialty=profile_in.specialty,
            bio=profile_in.bio,
            license_number=profile_in.license_number,
            approved=False,
            rating_avg=5.0
        )
        db.add(profile)
    else:
        profile.specialty = profile_in.specialty
        profile.bio = profile_in.bio
        profile.license_number = profile_in.license_number
        profile.approved = False
    
    db.commit()
    db.refresh(profile)
    return profile

@router.patch("/{doctor_id}/approve", response_model=DoctorProfileResponse)
def approve_doctor(
    doctor_id: str,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    profile = db.query(DoctorProfile).filter(DoctorProfile.user_id == doctor_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Doctor profile not found")
    profile.approved = True
    db.commit()
    db.refresh(profile)
    return profile

@router.patch("/me/status", response_model=UserResponse)
async def toggle_doctor_status(
    status_in: DoctorStatusUpdate,
    doctor: User = Depends(get_current_active_doctor),
    db: Session = Depends(get_db)
):
    doctor.is_active = status_in.is_active
    db.commit()
    db.refresh(doctor)
    
    # Broadcast through WebSockets
    await manager.broadcast_doctor_status(
        doctor_id=doctor.id,
        is_active=doctor.is_active,
        doctor_name=doctor.name
    )
    return doctor
