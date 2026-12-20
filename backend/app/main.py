"""FastAPI application entry point for QG-TRACK."""

from contextlib import asynccontextmanager
import logging
from typing import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.api.routes.health import get_health
from app.core.config import get_settings
from app.core.logging_config import configure_logging
from app.schemas.health import HealthResponse

settings = get_settings()
configure_logging(debug=settings.qg_debug)
logger = logging.getLogger("qg_track.api")


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncGenerator[None, None]:
    """Log startup and shutdown lifecycle events."""
    logger.info(
        "Starting %s v%s (%s)",
        settings.qg_app_name,
        settings.qg_app_version,
        settings.qg_app_phase,
    )
    yield
    logger.info("Shutting down %s", settings.qg_app_name)


app = FastAPI(
    title="QG-TRACK — Quantum Graph Computing for Particle Trajectory Reconstruction",
    description=(
        "An independent educational and experimental scientific computing API inspired by "
        "research published by CERN's Quantum Technology Initiative "
        "(https://quantum.web.cern.ch/quantum-graph-neural-networks/)."
    ),
    version=settings.qg_app_version,
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/", tags=["Root"], summary="Service welcome metadata")
def read_root() -> dict[str, str]:
    """Return minimal service discovery metadata."""
    return {
        "service": settings.qg_app_name,
        "version": settings.qg_app_version,
        "phase": settings.qg_app_phase,
        "health": f"{settings.qg_api_v1_prefix}/health",
        "system_info": f"{settings.qg_api_v1_prefix}/system/info",
        "docs": "/docs",
    }


@app.get(
    "/health",
    response_model=HealthResponse,
    tags=["System & Health"],
    summary="Root-level health check alias",
)
def root_health() -> HealthResponse:
    """Convenience alias for /api/v1/health."""
    return get_health()


app.include_router(api_router, prefix=settings.qg_api_v1_prefix)
