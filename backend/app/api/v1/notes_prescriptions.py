from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from backend.app.db.session import get_db
from backend.app.models.models import MedicalNote, Prescription, Appointment, User, Notification
from backend.app.schemas.schemas import (
    MedicalNoteCreate, MedicalNoteResponse,
    PrescriptionCreate, PrescriptionResponse
)
from backend.app.api.deps import get_current_user, get_current_active_doctor

router = APIRouter()

@router.post("/appointments/{appointment_id}/notes", response_model=MedicalNoteResponse)
def add_medical_note(
    appointment_id: str,
    note_in: MedicalNoteCreate,
    doctor: User = Depends(get_current_active_doctor),
    db: Session = Depends(get_db)
):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")

    note = MedicalNote(
        appointment_id=appointment_id,
        doctor_id=doctor.id,
        private_note=note_in.private_note or "",
        public_remark=note_in.public_remark or ""
    )
    db.add(note)

    # Notify pet owner if public remarks were added
    if note_in.public_remark and appt.user_id:
        notif = Notification(
            user_id=appt.user_id,
            type="medical_remark",
            message=f"Dr. {doctor.name} added consultation summary remarks for your visit."
        )
        db.add(notif)

    db.commit()
    db.refresh(note)
    return note

@router.get("/appointments/{appointment_id}/notes", response_model=List[MedicalNoteResponse])
def get_medical_notes(
    appointment_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")

    notes = db.query(MedicalNote).filter(MedicalNote.appointment_id == appointment_id).all()
    
    # Hide private note if pet owner is viewing
    if current_user.role == "user":
        for n in notes:
            n.private_note = None

    return notes

@router.post("/appointments/{appointment_id}/prescriptions", response_model=PrescriptionResponse)
def create_prescription(
    appointment_id: str,
    presc_in: PrescriptionCreate,
    doctor: User = Depends(get_current_active_doctor),
    db: Session = Depends(get_db)
):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")

    presc = Prescription(
        appointment_id=appointment_id,
        medicine_name=presc_in.medicine_name,
        dosage=presc_in.dosage,
        duration=presc_in.duration,
        instructions=presc_in.instructions or ""
    )
    db.add(presc)

    if appt.user_id:
        notif = Notification(
            user_id=appt.user_id,
            type="prescription_ready",
            message=f"A new digital prescription for {presc_in.medicine_name} ({presc_in.dosage}) has been issued by Dr. {doctor.name}."
        )
        db.add(notif)

    db.commit()
    db.refresh(presc)
    return presc

@router.get("/appointments/{appointment_id}/prescriptions", response_model=List[PrescriptionResponse])
def get_appointment_prescriptions(
    appointment_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Prescription).filter(Prescription.appointment_id == appointment_id).all()
