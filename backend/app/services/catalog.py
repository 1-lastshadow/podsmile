from decimal import Decimal

from fastapi import HTTPException, status

from app.schemas.order import ProductOut

SHIPPING_NOTE = "Free delivery across the UAE · 1–3 business days · Cash on delivery"

PRODUCTS: dict[str, ProductOut] = {
    "ULTRA-POD-KIT": ProductOut(
        sku="ULTRA-POD-KIT",
        name="Iasoonic Ultrasonic Pod Kit",
        tagline="Clinical-grade clean for aligners, retainers, and night guards — made for Dubai routines.",
        description=(
            "Compact 42,000 Hz ultrasonic cleaner with stainless tank and starter cleaning tablets. "
            "Removes plaque haze and odor without scratching clear appliances."
        ),
        price_aed=Decimal("249.00"),
        compare_at_aed=Decimal("349.00"),
        includes=[
            "1× Iasoonic ultrasonic cleaner pod",
            "30× cleaning tablets (starter)",
            "USB power cable",
            "Quick-start guide (EN)",
        ],
        shipping_note=SHIPPING_NOTE,
        currency="AED",
        in_stock=True,
    ),
    "TABLETS-REFILL-60": ProductOut(
        sku="TABLETS-REFILL-60",
        name="Cleaning Tablets Refill (60)",
        tagline="Two-month boost for your ultrasonic cycles.",
        description=(
            "Effervescent tablets sized for the Iasoonic pod. "
            "One tablet per cycle for a fresher, clearer appliance."
        ),
        price_aed=Decimal("89.00"),
        compare_at_aed=None,
        includes=["60× cleaning tablets"],
        shipping_note=SHIPPING_NOTE,
        currency="AED",
        in_stock=True,
    ),
}

DEFAULT_SKU = "ULTRA-POD-KIT"


def list_products() -> list[ProductOut]:
    return list(PRODUCTS.values())


def get_product(sku: str) -> ProductOut:
    product = PRODUCTS.get(sku)
    if not product or not product.in_stock:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product '{sku}' is not available",
        )
    return product
