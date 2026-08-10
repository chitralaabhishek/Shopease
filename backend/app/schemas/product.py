from pydantic import BaseModel
from typing import Optional

class ProductOut(BaseModel):
    id: str
    name: str
    price: float
    image_url: str
    category: str
    stock: int
    description: Optional[str] = ""

class ProductCreate(BaseModel):
    name: str
    price: float
    image_url: str
    category: str
    stock: int
    description: Optional[str] = ""
