from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.database import orders_collection
from app.utils.auth_utils import get_current_user

router = APIRouter(prefix="/orders", tags=["orders"])


@router.get("/")
async def get_my_orders(current_user: dict = Depends(get_current_user)):
    orders = []
    async for o in orders_collection.find({"user_id": current_user["_id"]}).sort("created_at", -1):
        o["_id"] = str(o["_id"])
        orders.append(o)
    return orders


@router.get("/{order_id}")
async def get_order(order_id: str, current_user: dict = Depends(get_current_user)):
    o = await orders_collection.find_one({"_id": ObjectId(order_id), "user_id": current_user["_id"]})
    if not o:
        raise HTTPException(status_code=404, detail="Order not found")
    o["_id"] = str(o["_id"])
    return o
