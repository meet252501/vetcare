from typing import Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api import deps
from app.models.symptom_report import SymptomReport, UrgencyLevel
from app.models.user import User
from app.schemas.models import SymptomReport as SymptomReportSchema, SymptomReportCreate

router = APIRouter()

def calculate_urgency(report: SymptomReportCreate) -> UrgencyLevel:
    emergency_keywords = ["breathing", "seizure", "stand", "bleeding"]
    text = report.description.lower()
    for kw in emergency_keywords:
        if kw in text:
            return UrgencyLevel.emergency
    
    if report.severity >= 6 or "days" in report.duration.lower():
        return UrgencyLevel.urgent
        
    return UrgencyLevel.routine

@router.post("/", response_model=SymptomReportSchema)
def create_report(
    *,
    db: Session = Depends(deps.get_db),
    report_in: SymptomReportCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    urgency = calculate_urgency(report_in)
    
    report = SymptomReport(
        **report_in.model_dump(),
        urgency=urgency
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    
    # In a real app, this is where we'd emit a websocket event to doctors
    return report

@router.get("/", response_model=List[SymptomReportSchema])
def read_reports(
    db: Session = Depends(deps.get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    # Doctors see all, users see their pets' reports
    if current_user.role.value == "doctor":
        return db.query(SymptomReport).filter(SymptomReport.status == "pending").all()
    
    # Simplify for MVP: users get all reports for their pets
    return db.query(SymptomReport).join(SymptomReport.pet).filter(SymptomReport.pet.has(owner_id=current_user.id)).all()
