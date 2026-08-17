from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from backend.app.db.session import get_db
from backend.app.models.models import Inventory, User
from backend.app.schemas.schemas import InventoryCreate, InventoryUpdate, InventoryResponse
from backend.app.api.deps import get_current_admin, get_current_user

router = APIRouter()

@router.get("", response_model=List[InventoryResponse])
def get_inventory(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Admins and doctors can view inventory
    return db.query(Inventory).order_by(Inventory.item_name.asc()).all()

@router.post("", response_model=InventoryResponse)
def create_inventory_item(
    item_in: InventoryCreate,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    item = Inventory(
        item_name=item_in.item_name,
        quantity=item_in.quantity,
        unit=item_in.unit,
        reorder_threshold=item_in.reorder_threshold
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.patch("/{item_id}", response_model=InventoryResponse)
def update_inventory_item(
    item_id: str,
    item_update: InventoryUpdate,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    item = db.query(Inventory).filter(Inventory.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")

    for field, val in item_update.model_dump(exclude_unset=True).items():
        setattr(item, field, val)

    db.commit()
    db.refresh(item)
    return item
