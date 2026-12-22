from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.crud import category as crud_category
from app.database import get_db
from app.models.user import User
from app.schemas.category import CategoryCreate, CategoryRead, CategoryUpdate

router = APIRouter(
    prefix="/categories",
    tags=["Categories (Categorias)"],
)


@router.get("/", response_model=List[CategoryRead])
def list_categories(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud_category.get_categories_by_user(db=db, user_id=current_user.id)


@router.post("/", response_model=CategoryRead, status_code=status.HTTP_201_CREATED)
def create_category_route(
    category_in: CategoryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    existing = crud_category.get_category_by_name_ci(
        db=db, name=category_in.name, user_id=current_user.id
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Já existe uma categoria com esse nome.",
        )

    try:
        return crud_category.create_category(
            db=db, category_in=category_in, user_id=current_user.id
        )
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Já existe uma categoria com esse nome.",
        )


@router.put("/{category_id}", response_model=CategoryRead)
def update_category_route(
    category_id: int,
    category_in: CategoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    updated = crud_category.update_category(
        db=db,
        category_id=category_id,
        category_in=category_in,
        user_id=current_user.id,
    )
    if not updated:
        raise HTTPException(status_code=404, detail="Categoria não encontrada.")
    return updated


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category_route(
    category_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    deleted = crud_category.delete_category(
        db=db, category_id=category_id, user_id=current_user.id
    )
    if not deleted:
        raise HTTPException(status_code=404, detail="Categoria não encontrada.")
    return None