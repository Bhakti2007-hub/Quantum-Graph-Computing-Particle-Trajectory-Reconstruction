"""Health, readiness, and system metadata schemas."""

from datetime import datetime
from typing import Dict, List, Literal

from pydantic import BaseModel, Field


ModuleStatus = Literal["active", "planned"]


class HealthResponse(BaseModel):
    """Response payload for API health checks."""

    status: Literal["ok"] = Field(description="Operational health state of the API service.")
    service: str = Field(description="Service name.")
    version: str = Field(description="Semantic version.")
    phase: str = Field(description="Current implemented development phase.")
    environment: str = Field(description="Deployment environment name.")
    timestamp_utc: datetime = Field(description="Server UTC timestamp.")
    uptime_seconds: float = Field(ge=0.0, description="Seconds since the API process started.")


class PipelineModuleStatus(BaseModel):
    """Status descriptor for one scientific platform module."""

    id: str
    phase: int
    name: str
    status: ModuleStatus
    description: str


class SystemInfoResponse(BaseModel):
    """Actual runtime environment and module capability inspection."""

    service: str
    version: str
    phase: str
    attribution: str
    cern_reference_url: str
    python_version: str
    platform: str
    api_docs_url: str
    scientific_packages_installed: Dict[str, bool]
    modules: List[PipelineModuleStatus]
    scientific_notice: str
