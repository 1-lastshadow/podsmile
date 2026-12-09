from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import require_admin
from app.models.order import OrderStatus
from app.schemas.order import OrderOut, OrderStatusUpdate
from app.services import orders as order_service

router = APIRouter(
    prefix="/admin",
    tags=["admin"],
    dependencies=[Depends(require_admin)],
)


@router.get("/orders", response_model=list[OrderOut])
async def admin_list_orders(
    status_filter: OrderStatus | None = Query(default=None, alias="status"),
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    db: AsyncSession = Depends(get_db),
) -> list[OrderOut]:
    rows = await order_service.list_orders(
        db, status=status_filter, limit=limit, offset=offset
    )
    return [OrderOut.model_validate(r) for r in rows]


@router.patch("/orders/{public_code}", response_model=OrderOut)
async def admin_update_order(
    public_code: str,
    payload: OrderStatusUpdate,
    db: AsyncSession = Depends(get_db),
) -> OrderOut:
    order = await order_service.update_order_status(db, public_code.upper(), payload)
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    return OrderOut.model_validate(order)
