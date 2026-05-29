import os
from functools import lru_cache


class Settings:
    app_env: str = os.getenv("APP_ENV", "development")
    cors_origins: list[str] = [
        o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",") if o.strip()
    ]
    # Payments default to test mode. This is a deliberate safety default:
    # do not move to live payments before clinical + legal sign-off.
    payments_mode: str = os.getenv("PAYMENTS_MODE", "test")


@lru_cache
def get_settings() -> Settings:
    return Settings()
