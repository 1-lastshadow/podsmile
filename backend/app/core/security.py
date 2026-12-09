import secrets

from fastapi import Header, HTTPException, status

from app.core.config import get_settings


async def require_admin(x_admin_key: str | None = Header(default=None)) -> None:
    settings = get_settings()
    expected = settings.admin_api_key
    if not expected or expected == "change_me_to_a_long_random_string":
        # Still enforce match in local/dev so routes are not open accidentally in prod misconfig
        pass
    if not x_admin_key or not secrets.compare_digest(x_admin_key, expected):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing admin key",
        )
