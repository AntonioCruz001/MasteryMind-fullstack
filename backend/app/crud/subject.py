from sqlalchemy.orm import Session, joinedload
from app.models.subject import Subject
from app.schemas.subjects import SubjectCreate, SubjectUpdate
from typing import List

def create_subject(db: Session, subject: SubjectCreate, user_id: int) -> Subject:
    db_subject = Subject(
        name=subject.name,
        description=subject.description,
        category_id=subject.category_id,
        user_id=user_id,
    )
    db.add(db_subject)
    db.commit()
    db.refresh(db_subject)
    return db_subject

def get_subjects(
    db: Session,
    user_id: int,
    skip: int = 0,
    limit: int = 100,
    include_hidden: bool = False,
) -> List[Subject]:
    query = (
        db.query(Subject)
        .options(joinedload(Subject.category))
        .filter(Subject.user_id == user_id)
    )

    if not include_hidden:
        query = query.filter(Subject.is_hidden.is_(False))
    return query.offset(skip).limit(limit).all()

def update_subject(
    db: Session,
    subject_id: int,
    user_id: int,
    subject_in: SubjectCreate | SubjectUpdate,
) -> Subject | None:
    db_subject = (
        db.query(Subject)
        .filter(Subject.id == subject_id, Subject.user_id == user_id)
        .first()
    )
    if not db_subject:
        return None

    data = subject_in.model_dump(exclude_unset=True)
    if "name" in data and data["name"] is not None:
        db_subject.name = data["name"]
    if "description" in data:
        db_subject.description = data["description"]
    if "category_id" in data:
        db_subject.category_id = data["category_id"]

    db.commit()
    db.refresh(db_subject)
    return db_subject

def delete_subject(db: Session, subject_id: int, user_id: int) -> bool:
    db_subject = db.query(Subject).filter(Subject.id == subject_id, Subject.user_id == user_id).first() 
    if db_subject:
        db.delete(db_subject)
        db.commit()
        return True
    return False



def set_subject_hidden(
    db: Session,
    subject_id: int,
    user_id: int,
    is_hidden: bool | None = None,
) -> Subject | None:
    db_subject = (
        db.query(Subject)
        .filter(Subject.id == subject_id, Subject.user_id == user_id)
        .first()
    )
    if not db_subject:
        return None

    target_hidden = (
        not bool(db_subject.is_hidden) if is_hidden is None else bool(is_hidden)
    )

    if db_subject.is_hidden != target_hidden:
        db_subject.is_hidden = target_hidden
        db.commit()
        db.refresh(db_subject)

    return db_subject