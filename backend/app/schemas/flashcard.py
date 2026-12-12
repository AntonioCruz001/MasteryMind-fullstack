from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import List, Optional, Literal
from app.enums import FlashcardStatus

class FlashcardBase(BaseModel):
    front: str
    back: str
    tags: List[str] = []


class FlashcardCreate(FlashcardBase):
    pass

class FlashcardUpdate(FlashcardBase):
    front: Optional[str] = None
    back: Optional[str] = None
    tags: Optional[List[str]] = None

class SubjectOut(BaseModel):
    id: int
    name: str

    model_config = ConfigDict(from_attributes=True)

class FlashcardRead(FlashcardBase):
    id:int
    subject_id: int
    level: int
    status: FlashcardStatus
    next_review_date: Optional[datetime] = None
    last_reviewed_at: Optional[datetime] = None
    last_result: Optional[str] = None
    is_hidden: bool 
    subject: Optional[SubjectOut] = None

    model_config = ConfigDict(from_attributes=True)


class FlashcardReview(BaseModel):
    result: Literal["acerto", "erro"]
    firstMistake: Optional[bool] = False

class FlashcardReset(BaseModel):
    # Contém os dados padrão para o reset
    status: FlashcardStatus = FlashcardStatus.LEARNING
    level: int = 0
    next_review_date: Optional[datetime] = None
    last_result: Optional[str] = None
    last_reviewed_at: Optional[datetime] = None



class FlashcardHideUpdate(BaseModel):
    is_hidden: Optional[bool] = None


class FlashcardHide(BaseModel):
    id: int
    subject_id: int
    is_hidden: bool

    model_config = ConfigDict(from_attributes=True)


# class FlashcardOut(BaseModel):
#     id: int
#     front: str
#     back: str
#     subject_id: Optional[int]
#     subject: Optional[SubjectOut] = None # <--- Isso faz o FastAPI mandar o objeto junto!
#     # ... outros campos
