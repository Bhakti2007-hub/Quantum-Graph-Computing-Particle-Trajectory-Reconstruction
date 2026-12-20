"""Typed application configuration using Pydantic Settings."""

from functools import lru_cache
from typing import List

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Runtime settings loaded from environment variables or .env file."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    qg_app_name: str = "QG-TRACK API"
    qg_app_version: str = "0.1.0"
    qg_app_phase: str = "Phase 1 — Foundation and Design System"
    qg_app_env: str = "development"
    qg_debug: bool = True
    qg_host: str = "127.0.0.1"
    qg_port: int = 8000
    qg_api_v1_prefix: str = "/api/v1"
    qg_cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    @field_validator("qg_api_v1_prefix")
    @classmethod
    def ensure_leading_slash(cls, value: str) -> str:
        cleaned = value.strip().rstrip("/")
        if not cleaned.startswith("/"):
            return f"/{cleaned}"
        return cleaned

    @property
    def cors_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.qg_cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    """Return a cached Settings instance."""
    return Settings()
