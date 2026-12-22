from pydantic import BaseModel, ConfigDict
from typing import Optional
from app.schemas.category import CategoryRead

class SubjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    category_id: Optional[int] = None

class SubjectCreate(SubjectBase):
    pass

class SubjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category_id: Optional[int] = None

class SubjectRead(SubjectBase):
    id: int
    user_id: int
    is_hidden: bool
    category: Optional[CategoryRead] = None

    model_config = ConfigDict(from_attributes=True)

class SubjectHide(BaseModel):
    is_hidden: bool | None = None