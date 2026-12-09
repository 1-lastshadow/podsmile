"""GCC phone normalization for KW / AE / SA (COD market v1)."""

from __future__ import annotations

import re
from dataclasses import dataclass

from fastapi import HTTPException, status

_DIGITS = re.compile(r"\D+")


@dataclass(frozen=True)
class PhoneResult:
    e164: str
    region: str


# National length after country code digits
_RULES: dict[str, tuple[str, int]] = {
    "965": ("KW", 8),  # Kuwait mobile typically 8 digits
    "971": ("AE", 9),  # UAE: 9 digits after 971 (e.g. 5xxxxxxxx)
    "966": ("SA", 9),  # KSA: 9 digits after 966 (e.g. 5xxxxxxxx)
}


def _only_digits(value: str) -> str:
    return _DIGITS.sub("", value)


def normalize_gcc_phone(raw: str) -> PhoneResult:
    digits = _only_digits(raw)
    if not digits:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Phone number is required",
        )

    # 00 international prefix
    if digits.startswith("00"):
        digits = digits[2:]

    # Already has country code
    for cc, (region, length) in _RULES.items():
        if digits.startswith(cc) and len(digits) == len(cc) + length:
            national = digits[len(cc) :]
            if region in ("AE", "SA") and not national.startswith("5"):
                raise HTTPException(
                    status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                    detail=f"{region} mobile numbers should start with 5",
                )
            return PhoneResult(e164=f"+{digits}", region=region)

    # Leading 0 national format — default assumption: Kuwait if 8 digits after 0,
    # else try AE/SA 9-digit mobiles.
    if digits.startswith("0"):
        national = digits[1:]
        if len(national) == 8:
            return PhoneResult(e164=f"+965{national}", region="KW")
        if len(national) == 9 and national.startswith("5"):
            # Ambiguous AE vs SA without explicit code — require country code
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="For UAE/KSA numbers include country code (+971 / +966)",
            )

    # Bare Kuwait national (8 digits)
    if len(digits) == 8:
        return PhoneResult(e164=f"+965{digits}", region="KW")

    # Bare 9-digit mobile without CC — reject with guidance
    if len(digits) == 9 and digits.startswith("5"):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Include country code: +965 (KW), +971 (AE), or +966 (SA)",
        )

    raise HTTPException(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        detail="Use a valid Kuwait (+965), UAE (+971), or KSA (+966) mobile number",
    )
