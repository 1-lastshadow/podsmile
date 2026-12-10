"""GCC phone normalization — UAE primary (Dubai store), plus KW / SA."""

from __future__ import annotations

import re
from dataclasses import dataclass

from fastapi import HTTPException, status

_DIGITS = re.compile(r"\D+")


@dataclass(frozen=True)
class PhoneResult:
    e164: str
    region: str


_RULES: dict[str, tuple[str, int]] = {
    "971": ("AE", 9),
    "965": ("KW", 8),
    "966": ("SA", 9),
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

    if digits.startswith("00"):
        digits = digits[2:]

    for cc, (region, length) in _RULES.items():
        if digits.startswith(cc) and len(digits) == len(cc) + length:
            national = digits[len(cc) :]
            if region in ("AE", "SA") and not national.startswith("5"):
                raise HTTPException(
                    status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                    detail=f"{region} mobile numbers should start with 5",
                )
            return PhoneResult(e164=f"+{digits}", region=region)

    # UAE national with leading 0: 05xxxxxxxx
    if digits.startswith("0") and len(digits) == 10 and digits[1] == "5":
        return PhoneResult(e164=f"+971{digits[1:]}", region="AE")

    # Bare UAE mobile (9 digits starting with 5) — Dubai default
    if len(digits) == 9 and digits.startswith("5"):
        return PhoneResult(e164=f"+971{digits}", region="AE")

    # Bare Kuwait national
    if len(digits) == 8:
        return PhoneResult(e164=f"+965{digits}", region="KW")

    if digits.startswith("0") and len(digits) == 9:
        return PhoneResult(e164=f"+965{digits[1:]}", region="KW")

    raise HTTPException(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        detail="Use a valid UAE (+971), Kuwait (+965), or KSA (+966) mobile number",
    )
