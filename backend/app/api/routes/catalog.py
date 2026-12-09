from fastapi import APIRouter

from app.schemas.order import ProductOut
from app.services.catalog import get_product, list_products

router = APIRouter(prefix="/catalog", tags=["catalog"])


@router.get("/products", response_model=list[ProductOut])
async def products() -> list[ProductOut]:
    return list_products()


@router.get("/products/{sku}", response_model=ProductOut)
async def product(sku: str) -> ProductOut:
    return get_product(sku)
