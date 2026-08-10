import hmac
import hashlib
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.config import settings
from app.database import orders_collection
from app.utils.auth_utils import get_current_user
from app.utils.razorpay_client import client as razorpay_client
from app.schemas.order import CreateOrderRequest, VerifyPaymentRequest

router = APIRouter(prefix="/payment", tags=["payment"])


@router.post("/create-order")
async def create_order(payload: CreateOrderRequest, current_user: dict = Depends(get_current_user)):
    amount_paise = int(payload.amount * 100)  # Razorpay expects paise

    razorpay_order = razorpay_client.order.create({
        "amount": amount_paise,
        "currency": "INR",
        "payment_capture": 1,
    })

    order_doc = {
        "user_id": current_user["_id"],
        "items": [item.model_dump() for item in payload.items],
        "total_amount": payload.amount,
        "status": "created",
        "razorpay_order_id": razorpay_order["id"],
        "payment_id": None,
        "created_at": datetime.utcnow(),
    }
    result = await orders_collection.insert_one(order_doc)

    return {
        "order_id": str(result.inserted_id),
        "razorpay_order_id": razorpay_order["id"],
        "amount": amount_paise,
        "currency": "INR",
        "key_id": settings.razorpay_key_id,
    }


@router.post("/verify")
async def verify_payment(payload: VerifyPaymentRequest, current_user: dict = Depends(get_current_user)):
    generated_signature = hmac.new(
        key=settings.razorpay_key_secret.encode(),
        msg=f"{payload.razorpay_order_id}|{payload.razorpay_payment_id}".encode(),
        digestmod=hashlib.sha256,
    ).hexdigest()

    if generated_signature != payload.razorpay_signature:
        await orders_collection.update_one(
            {"_id": ObjectId(payload.order_id)},
            {"$set": {"status": "failed"}},
        )
        raise HTTPException(status_code=400, detail="Payment verification failed")

    await orders_collection.update_one(
        {"_id": ObjectId(payload.order_id)},
        {"$set": {
            "status": "paid",
            "payment_id": payload.razorpay_payment_id,
        }},
    )
    return {"status": "success", "message": "Payment verified"}
