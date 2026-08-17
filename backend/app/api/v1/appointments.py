from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from backend.app.db.session import get_db
from backend.app.models.models import Appointment, User, SymptomReport, MedicalNote, Prescription, Review, Pet
from backend.app.schemas.schemas import AppointmentCreate, AppointmentResponse, AppointmentStatusUpdate
from backend.app.api.deps import get_current_user
from backend.app.api.v1.symptom_reports import format_symptom_report

router = APIRouter()

def format_appointment(appt: Appointment, current_user: User) -> dict:
    doc = appt.doctor
    usr = appt.user
    symptom_rep = appt.symptom_report
    pet = symptom_rep.pet if symptom_rep else None
    
    # Filter notes based on role: private notes visible only to doctor and admin (doc 03)
    notes_formatted = []
    for n in appt.medical_notes:
        note_dict = {
            "id": n.id,
            "appointment_id": n.appointment_id,
            "doctor_id": n.doctor_id,
            "public_remark": n.public_remark,
            "created_at": n.created_at
        }
        if current_user.role in ["doctor", "admin"]:
            note_dict["private_note"] = n.private_note
        else:
            note_dict["private_note"] = None
        notes_formatted.append(note_dict)

    return {
        "id": appt.id,
        "symptom_report_id": appt.symptom_report_id,
        "user_id": appt.user_id,
        "doctor_id": appt.doctor_id,
        "user_name": usr.name if usr else "Client",
        "doctor_name": doc.name if doc else "Unassigned Doctor",
        "pet_name": pet.name if pet else "Pet",
        "scheduled_at": appt.scheduled_at,
        "status": appt.status,
        "created_at": appt.created_at,
        "symptom_report": format_symptom_report(symptom_rep) if symptom_rep else None,
        "medical_notes": notes_formatted,
        "prescriptions": [
            {
                "id": p.id,
                "appointment_id": p.appointment_id,
                "medicine_name": p.medicine_name,
                "dosage": p.dosage,
                "duration": p.duration,
                "instructions": p.instructions,
                "created_at": p.created_at
            }
            for p in appt.prescriptions
        ],
        "reviews": [
            {
                "id": r.id,
                "appointment_id": r.appointment_id,
                "rating": r.rating,
                "comment": r.comment,
                "created_at": r.created_at
            }
            for r in appt.reviews
        ]
    }

@router.post("", response_model=AppointmentResponse)
def create_appointment(
    appt_in: AppointmentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    appointment = Appointment(
        user_id=current_user.id,
        doctor_id=appt_in.doctor_id,
        symptom_report_id=appt_in.symptom_report_id,
        scheduled_at=appt_in.scheduled_at,
        status="scheduled"
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return format_appointment(appointment, current_user)

@router.get("/me", response_model=List[AppointmentResponse])
def get_my_appointments(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "doctor":
        appts = db.query(Appointment).filter(
            (Appointment.doctor_id == current_user.id) | (Appointment.doctor_id == None)
        ).order_by(Appointment.created_at.desc()).all()
    elif current_user.role == "admin":
        appts = db.query(Appointment).order_by(Appointment.created_at.desc()).all()
    else:
        appts = db.query(Appointment).filter(Appointment.user_id == current_user.id).order_by(Appointment.created_at.desc()).all()

    return [format_appointment(a, current_user) for a in appts]

@router.get("/{appointment_id}", response_model=AppointmentResponse)
def get_appointment(
    appointment_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Check permissions
    if current_user.role == "user" and appt.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return format_appointment(appt, current_user)

@router.patch("/{appointment_id}", response_model=AppointmentResponse)
def update_appointment_status(
    appointment_id: str,
    status_update: AppointmentStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")

    appt.status = status_update.status
    if status_update.status == "completed" and appt.symptom_report:
        appt.symptom_report.status = "closed"

    db.commit()
    db.refresh(appt)
    return format_appointment(appt, current_user)
