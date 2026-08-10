from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.database import products_collection
from app.schemas.product import ProductOut, ProductCreate

router = APIRouter(prefix="/products", tags=["products"])


def serialize(p) -> ProductOut:
    return ProductOut(
        id=str(p["_id"]),
        name=p["name"],
        price=p["price"],
        image_url=p["image_url"],
        category=p["category"],
        stock=p["stock"],
        description=p.get("description", ""),
    )


@router.get("/", response_model=list[ProductOut])
async def list_products(category: str | None = None):
    query = {"category": category} if category else {}
    products = []
    async for p in products_collection.find(query):
        products.append(serialize(p))
    return products


@router.get("/{product_id}", response_model=ProductOut)
async def get_product(product_id: str):
    p = await products_collection.find_one({"_id": ObjectId(product_id)})
    if not p:
        raise HTTPException(status_code=404, detail="Product not found")
    return serialize(p)


# Simple admin-style create endpoint (add your own auth check before using in prod)
@router.post("/", response_model=ProductOut)
async def create_product(payload: ProductCreate):
    result = await products_collection.insert_one(payload.model_dump())
    p = await products_collection.find_one({"_id": result.inserted_id})
    return serialize(p)
