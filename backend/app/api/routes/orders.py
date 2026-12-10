from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.schemas.order import OrderCreate, OrderCreated, OrderOut
from app.services import orders as order_service

router = APIRouter(prefix="/orders", tags=["orders"])


@router.post("", response_model=OrderCreated, status_code=status.HTTP_201_CREATED)
async def create_order(
    payload: OrderCreate, db: AsyncSession = Depends(get_db)
) -> OrderCreated:
    order = await order_service.create_order(db, payload)
    return OrderCreated(
        public_code=order.public_code,
        total_amount=order.total_amount,
        currency=order.currency,
        payment_method=order.payment_method,
        status=order.status,
        review_flag=order.review_flag,
    )


@router.get("/{public_code}", response_model=OrderOut)
async def get_order(
    public_code: str, db: AsyncSession = Depends(get_db)
) -> OrderOut:
    order = await order_service.get_order_by_code(db, public_code.upper())
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    return OrderOut.model_validate(order)
