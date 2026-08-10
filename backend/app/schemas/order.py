from pydantic import BaseModel
from typing import List

class OrderItem(BaseModel):
    product_id: str
    name: str
    price: float
    quantity: int

class CreateOrderRequest(BaseModel):
    items: List[OrderItem]
    amount: float  # in rupees

class VerifyPaymentRequest(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    order_id: str  # our internal Mongo order _id
