"""Phase 1 tests for QG-TRACK FastAPI health and metadata endpoints."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint() -> None:
    response = client.get("/")
    assert response.status_code == 200
    payload = response.json()
    assert payload["service"] == "QG-TRACK API"
    assert payload["docs"] == "/docs"
    assert payload["health"] == "/api/v1/health"


def test_v1_health_endpoint() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "QG-TRACK API"
    assert payload["version"] == "0.1.0"
    assert "Phase 1" in payload["phase"]
    assert payload["uptime_seconds"] >= 0.0
    assert "timestamp_utc" in payload


def test_root_health_alias() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_system_info_endpoint() -> None:
    response = client.get("/api/v1/system/info")
    assert response.status_code == 200
    payload = response.json()
    assert payload["cern_reference_url"] == "https://quantum.web.cern.ch/quantum-graph-neural-networks/"
    assert isinstance(payload["scientific_packages_installed"], dict)
    assert "pennylane" in payload["scientific_packages_installed"]
    modules = payload["modules"]
    assert len(modules) == 6
    assert modules[0]["id"] == "foundation"
    assert modules[0]["status"] == "active"
    assert all(mod["status"] == "planned" for mod in modules[1:])
