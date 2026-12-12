from pydantic import BaseModel, ConfigDict
from typing import Optional

class SubjectBase(BaseModel):
    name: str
    description: Optional[str] = None

class SubjectCreate(SubjectBase):
    pass

class SubjectRead(SubjectBase):
    id: int
    user_id: int
    is_hidden: bool

    model_config = ConfigDict(from_attributes=True)

class SubjectHide(BaseModel):
    is_hidden: bool | None = None