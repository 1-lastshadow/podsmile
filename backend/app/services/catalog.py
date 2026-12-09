from decimal import Decimal

from fastapi import HTTPException, status

from app.schemas.order import ProductOut

SHIPPING_NOTE = "Free delivery across Kuwait · 1–3 business days · Cash on delivery"

PRODUCTS: dict[str, ProductOut] = {
    "ULTRA-POD-KIT": ProductOut(
        sku="ULTRA-POD-KIT",
        name="Ultrasonic Cleaner Pod Kit",
        tagline="Deep-clean retainers, aligners, and night guards in minutes.",
        description=(
            "Compact ultrasonic cleaning pod with a starter pack of cleaning tablets. "
            "Designed for daily hygiene of clear aligners, retainers, and night guards."
        ),
        price_kwd=Decimal("14.900"),
        compare_at_kwd=Decimal("19.900"),
        includes=[
            "1× ultrasonic cleaner pod",
            "30× cleaning tablets (starter)",
            "USB charging cable",
            "Quick-start guide",
        ],
        shipping_note=SHIPPING_NOTE,
        currency="KWD",
        in_stock=True,
    ),
    "TABLETS-REFILL-60": ProductOut(
        sku="TABLETS-REFILL-60",
        name="Cleaning Tablets Refill (60)",
        tagline="Two-month tablet refill for the ultrasonic pod.",
        description=(
            "Effervescent cleaning tablets sized for the ultrasonic pod. "
            "Use one tablet per cycle for fresh-feeling aligners and guards."
        ),
        price_kwd=Decimal("6.900"),
        compare_at_kwd=None,
        includes=["60× cleaning tablets"],
        shipping_note=SHIPPING_NOTE,
        currency="KWD",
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
