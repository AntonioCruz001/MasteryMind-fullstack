from typing import List
from sqlalchemy.orm import Session
from app.models.category import Category
from app.schemas.category import CategoryCreate, CategoryUpdate


def get_categories_by_user(db: Session, user_id: int) -> List[Category]:
    return (
        db.query(Category)
        .filter(Category.user_id == user_id)
        .order_by(Category.name.asc())
        .all()
    )


def get_category_by_id(db: Session, category_id: int, user_id: int) -> Category | None:
    return (
        db.query(Category)
        .filter(Category.id == category_id, Category.user_id == user_id)
        .first()
    )


def get_category_by_name_ci(db: Session, name: str, user_id: int) -> Category | None:
    normalized = name.strip().lower()
    return (
        db.query(Category)
        .filter(
            Category.user_id == user_id,
            Category.name.ilike(normalized),
        )
        .first()
    )


def create_category(db: Session, category_in: CategoryCreate, user_id: int) -> Category:
    existing = get_category_by_name_ci(db, category_in.name, user_id)
    if existing:
        return existing

    db_category = Category(name=category_in.name.strip(), user_id=user_id)
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category


def update_category(
    db: Session,
    category_id: int,
    category_in: CategoryUpdate,
    user_id: int,
) -> Category | None:
    db_category = get_category_by_id(db, category_id, user_id)
    if not db_category:
        return None

    db_category.name = category_in.name.strip()
    db.commit()
    db.refresh(db_category)
    return db_category


def delete_category(db: Session, category_id: int, user_id: int) -> bool:
    db_category = get_category_by_id(db, category_id, user_id)
    if not db_category:
        return False

    db.delete(db_category)
    db.commit()
    return True