from __future__ import annotations

import secrets
import string
from datetime import datetime, timedelta, timezone
from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.order import Order, OrderStatus
from app.schemas.order import OrderCreate, OrderStatusUpdate
from app.services.catalog import get_product
from app.services.phone import normalize_gcc_phone


def _public_code() -> str:
    alphabet = string.ascii_uppercase + string.digits
    return "SC" + "".join(secrets.choice(alphabet) for _ in range(8))


async def create_order(db: AsyncSession, payload: OrderCreate) -> Order:
    phone = normalize_gcc_phone(payload.phone)
    product = get_product(payload.product_sku)

    unit = Decimal(product.price_kwd)
    shipping = Decimal("0.000")
    total = (unit * payload.quantity) + shipping

    review_flag: str | None = None
    window_start = datetime.now(timezone.utc) - timedelta(hours=6)
    existing = await db.scalar(
        select(Order).where(
            Order.phone_e164 == phone.e164,
            Order.product_sku == product.sku,
            Order.created_at >= window_start,
        )
    )
    if existing:
        review_flag = "possible_duplicate_6h"

    order = Order(
        public_code=_public_code(),
        customer_name=payload.customer_name,
        phone_e164=phone.e164,
        phone_region=phone.region,
        governorate=payload.governorate,
        area=payload.area,
        address_line=payload.address_line,
        notes=payload.notes,
        product_sku=product.sku,
        product_name=product.name,
        quantity=payload.quantity,
        unit_price_kwd=unit,
        shipping_kwd=shipping,
        total_kwd=total,
        currency="KWD",
        payment_method="cod",
        status=OrderStatus.new,
        review_flag=review_flag,
        utm_source=payload.utm_source,
        utm_medium=payload.utm_medium,
        utm_campaign=payload.utm_campaign,
        landing_path=payload.landing_path,
    )
    db.add(order)
    await db.commit()
    await db.refresh(order)
    return order


async def get_order_by_code(db: AsyncSession, public_code: str) -> Order | None:
    return await db.scalar(select(Order).where(Order.public_code == public_code))


async def list_orders(
    db: AsyncSession,
    *,
    status: OrderStatus | None = None,
    limit: int = 50,
    offset: int = 0,
) -> list[Order]:
    stmt = select(Order).order_by(Order.created_at.desc()).limit(limit).offset(offset)
    if status is not None:
        stmt = stmt.where(Order.status == status)
    result = await db.scalars(stmt)
    return list(result.all())


async def update_order_status(
    db: AsyncSession, public_code: str, payload: OrderStatusUpdate
) -> Order | None:
    order = await get_order_by_code(db, public_code)
    if not order:
        return None
    order.status = payload.status
    if payload.admin_notes is not None:
        order.admin_notes = payload.admin_notes
    await db.commit()
    await db.refresh(order)
    return order
