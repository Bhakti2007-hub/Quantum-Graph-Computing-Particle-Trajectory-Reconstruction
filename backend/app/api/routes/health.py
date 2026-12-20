"""Health and system metadata routes."""

from datetime import datetime, timezone
import importlib.util
import platform
import time

from fastapi import APIRouter

from app.core.config import get_settings
from app.schemas.health import (
    HealthResponse,
    PipelineModuleStatus,
    SystemInfoResponse,
)

router = APIRouter(tags=["System & Health"])

_PROCESS_START_MONOTONIC = time.monotonic()

_INSPECTED_PACKAGES = (
    "numpy",
    "scipy",
    "pandas",
    "networkx",
    "sklearn",
    "sqlalchemy",
    "pennylane",
    "qiskit",
    "torch",
)

_PIPELINE_MODULES = [
    PipelineModuleStatus(
        id="foundation",
        phase=1,
        name="API Foundation & Observatory Shell",
        status="active",
        description="FastAPI service, typed health endpoints, Royal Toxic UI shell, and interactive 3D detector geometry preview.",
    ),
    PipelineModuleStatus(
        id="ingestion",
        phase=2,
        name="TrackML Dataset Ingestion & Validation",
        status="planned",
        description="CSV/JSON/TrackML-compatible hit loading, schema validation, integrity checks, and truth-label isolation.",
    ),
    PipelineModuleStatus(
        id="graph_builder",
        phase=3,
        name="Detector Geometry & Graph Construction",
        status="planned",
        description="Layer-ordered spatial proximity edge construction, geometric filtering, and graph topology statistics.",
    ),
    PipelineModuleStatus(
        id="classical_baseline",
        phase=4,
        name="Classical Edge Classification Baseline",
        status="planned",
        description="scikit-learn edge classifier with leak-free splits, precision/recall/F1/ROC-AUC, and tracking efficiency metrics.",
    ),
    PipelineModuleStatus(
        id="quantum_hybrid",
        phase=5,
        name="Hybrid Quantum-Classical GNN Engine",
        status="planned",
        description="Small-scale PennyLane parameterized circuit experiment with configurable qubit count and depth.",
    ),
    PipelineModuleStatus(
        id="experiments",
        phase=6,
        name="Experiment Tracking & SQLite Registry",
        status="planned",
        description="Persistent experiment history, reproducibility seeds, background execution, and export.",
    ),
]


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="API health check",
)
def get_health() -> HealthResponse:
    """Return service liveness, version, current phase, and uptime."""
    settings = get_settings()
    uptime = max(0.0, time.monotonic() - _PROCESS_START_MONOTONIC)
    return HealthResponse(
        status="ok",
        service=settings.qg_app_name,
        version=settings.qg_app_version,
        phase=settings.qg_app_phase,
        environment=settings.qg_app_env,
        timestamp_utc=datetime.now(timezone.utc),
        uptime_seconds=round(uptime, 3),
    )


@router.get(
    "/system/info",
    response_model=SystemInfoResponse,
    summary="Runtime environment and module status",
)
def get_system_info() -> SystemInfoResponse:
    """Report actual installed scientific libraries and module readiness."""
    settings = get_settings()
    installed = {
        pkg: importlib.util.find_spec(pkg) is not None for pkg in _INSPECTED_PACKAGES
    }
    return SystemInfoResponse(
        service=settings.qg_app_name,
        version=settings.qg_app_version,
        phase=settings.qg_app_phase,
        attribution=(
            "An independent educational and experimental implementation inspired by "
            "research published by CERN's Quantum Technology Initiative."
        ),
        cern_reference_url="https://quantum.web.cern.ch/quantum-graph-neural-networks/",
        python_version=platform.python_version(),
        platform=f"{platform.system()} {platform.release()}",
        api_docs_url="/docs",
        scientific_packages_installed=installed,
        modules=_PIPELINE_MODULES,
        scientific_notice=(
            "Phase 1 provides the foundation and an illustrative 3D detector geometry preview only. "
            "No TrackML reconstruction metrics or quantum circuit results are computed or claimed yet."
        ),
    )
