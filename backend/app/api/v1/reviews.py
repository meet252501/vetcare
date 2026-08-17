from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from backend.app.db.session import get_db
from backend.app.models.models import Review, Appointment, User, DoctorProfile
from backend.app.schemas.schemas import ReviewCreate, ReviewResponse
from backend.app.api.deps import get_current_user

router = APIRouter()

@router.post("/appointments/{appointment_id}/review", response_model=ReviewResponse)
def create_appointment_review(
    appointment_id: str,
    review_in: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    if appt.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only the pet owner can review this appointment")

    review = Review(
        appointment_id=appointment_id,
        rating=review_in.rating,
        comment=review_in.comment or ""
    )
    db.add(review)

    # Recalculate doctor rating average if doctor was assigned
    if appt.doctor_id:
        doc_profile = db.query(DoctorProfile).filter(DoctorProfile.user_id == appt.doctor_id).first()
        if doc_profile:
            all_reviews = (
                db.query(Review)
                .join(Appointment, Review.appointment_id == Appointment.id)
                .filter(Appointment.doctor_id == appt.doctor_id)
                .all()
            )
            ratings = [r.rating for r in all_reviews] + [review_in.rating]
            doc_profile.rating_avg = round(sum(ratings) / len(ratings), 1)

    db.commit()
    db.refresh(review)
    return review

@router.get("/doctors/{doctor_id}/reviews", response_model=List[ReviewResponse])
def get_doctor_reviews(
    doctor_id: str,
    db: Session = Depends(get_db)
):
    reviews = (
        db.query(Review)
        .join(Appointment, Review.appointment_id == Appointment.id)
        .filter(Appointment.doctor_id == doctor_id)
        .order_by(Review.created_at.desc())
        .all()
    )
    return reviews
