from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api import deps
from app.models.pet import Pet
from app.models.user import User
from app.schemas.models import Pet as PetSchema, PetCreate

router = APIRouter()

@router.post("/", response_model=PetSchema)
def create_pet(
    *,
    db: Session = Depends(deps.get_db),
    pet_in: PetCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    pet = Pet(
        **pet_in.model_dump(),
        owner_id=current_user.id
    )
    db.add(pet)
    db.commit()
    db.refresh(pet)
    return pet

@router.get("/", response_model=List[PetSchema])
def read_pets(
    db: Session = Depends(deps.get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    pets = db.query(Pet).filter(Pet.owner_id == current_user.id).all()
    return pets
