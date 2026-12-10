from datetime import datetime
from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel, Field, field_validator

from app.models.order import OrderStatus


class OrderCreate(BaseModel):
    customer_name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=8, max_length=20)
    governorate: str = Field(min_length=2, max_length=80)
    area: str = Field(min_length=2, max_length=80)
    address_line: str = Field(min_length=5, max_length=255)
    notes: str | None = Field(default=None, max_length=1000)
    product_sku: str = Field(min_length=2, max_length=64)
    quantity: int = Field(default=1, ge=1, le=10)
    utm_source: str | None = None
    utm_medium: str | None = None
    utm_campaign: str | None = None
    landing_path: str | None = None

    @field_validator("customer_name", "governorate", "area", "address_line")
    @classmethod
    def strip_text(cls, value: str) -> str:
        return value.strip()


class OrderStatusUpdate(BaseModel):
    status: OrderStatus
    admin_notes: str | None = Field(default=None, max_length=2000)


class OrderOut(BaseModel):
    id: UUID
    public_code: str
    customer_name: str
    phone_e164: str
    phone_region: str
    governorate: str
    area: str
    address_line: str
    notes: str | None
    product_sku: str
    product_name: str
    quantity: int
    unit_price: Decimal
    shipping_fee: Decimal
    total_amount: Decimal
    currency: str
    payment_method: str
    status: OrderStatus
    admin_notes: str | None
    review_flag: str | None
    utm_source: str | None
    utm_medium: str | None
    utm_campaign: str | None
    landing_path: str | None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class OrderCreated(BaseModel):
    public_code: str
    total_amount: Decimal
    currency: str
    payment_method: str
    status: OrderStatus
    review_flag: str | None = None


class ProductOut(BaseModel):
    sku: str
    name: str
    tagline: str
    description: str
    price_aed: Decimal
    compare_at_aed: Decimal | None = None
    includes: list[str]
    shipping_note: str
    currency: str = "AED"
    in_stock: bool = True
