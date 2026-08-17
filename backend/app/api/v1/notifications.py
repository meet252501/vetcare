from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from backend.app.db.session import get_db
from backend.app.models.models import Notification, User
from backend.app.schemas.schemas import NotificationResponse
from backend.app.api.deps import get_current_user

router = APIRouter()

# In-memory storage for Web Push subscriptions (for demo & MVP)
push_subscriptions: Dict[str, Any] = {}

@router.get("/me", response_model=List[NotificationResponse])
def get_my_notifications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return (
        db.query(Notification)
        .filter(Notification.user_id == current_user.id)
        .order_by(Notification.created_at.desc())
        .limit(50)
        .all()
    )

@router.patch("/{notification_id}/read", response_model=NotificationResponse)
def mark_notification_read(
    notification_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    notif = db.query(Notification).filter(Notification.id == notification_id).first()
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found")
    if notif.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    notif.read = True
    db.commit()
    db.refresh(notif)
    return notif

@router.post("/push-subscription")
def save_push_subscription(
    subscription: Dict[str, Any],
    current_user: User = Depends(get_current_user)
):
    push_subscriptions[current_user.id] = subscription
    return {"status": "subscribed", "user_id": current_user.id}
