from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = (
        "postgresql+asyncpg://sonic:sonic_dev_only_change_me@localhost:5432/sonic_cod"
    )
    frontend_origin: str = "http://localhost:3000"
    cors_extra_origins: str = ""
    admin_api_key: str = "change_me_to_a_long_random_string"

    meta_capi_token: str = ""
    meta_pixel_id: str = ""
    tiktok_access_token: str = ""
    tiktok_pixel_id: str = ""

    # Catalog / market defaults (not secrets)
    market_code: str = "KW"
    currency_code: str = "KWD"
    currency_decimals: int = 3

    @property
    def cors_origins(self) -> list[str]:
        origins = [self.frontend_origin.strip()]
        if self.cors_extra_origins.strip():
            origins.extend(
                o.strip() for o in self.cors_extra_origins.split(",") if o.strip()
            )
        # Local Next.js defaults for developer convenience
        for local in ("http://localhost:3000", "http://127.0.0.1:3000"):
            if local not in origins:
                origins.append(local)
        return origins


@lru_cache
def get_settings() -> Settings:
    return Settings()
