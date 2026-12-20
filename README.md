<<<<<<< HEAD
# QG-TRACK — Quantum Graph Computing for Particle Trajectory Reconstruction

> An independent educational and experimental implementation inspired by research published by CERN's Quantum Technology Initiative. Not affiliated with, endorsed by, or developed by CERN.

Primary research reference: <https://quantum.web.cern.ch/quantum-graph-neural-networks/>

## Current Status: Phase 1 — Foundation and Design System

This repository is being developed in **9 strict incremental phases**. Phase 1 establishes:

- **Backend (`backend/`)**: Modular FastAPI service with Pydantic settings, structured logging, CORS configuration, `/api/v1/health`, `/api/v1/system/info`, `/health` alias, Swagger `/docs`, and pytest smoke tests.
- **Frontend (`frontend/`)**: React + TypeScript + Vite + Tailwind CSS application implementing the **Royal Toxic** design system (`#17101D`, `#382044`, `#70418A`, `#8ED13E`, `#E2EF52`), Space Grotesk / IBM Plex Sans / IBM Plex Mono typography, original `QG-TRACK` SVG emblem and favicon, responsive shell across all 9 routes, asymmetric immersive landing page, and an interactive React Three Fiber 3D particle detector geometry preview with a 2D SVG transverse (`r–φ`) fallback.

### Scientific Honesty Notice

Phase 1 renders a **deterministic schematic helix geometry preview** only. TrackML dataset ingestion (Phase 2), hit-to-graph construction (Phase 3), classical baseline training (Phase 4), and hybrid PennyLane quantum-classical experimentation (Phase 5) are scheduled for subsequent phases. No reconstruction metrics or quantum results are fabricated or claimed.

## Local Setup (PowerShell)

### 1. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

API docs: `http://127.0.0.1:8000/docs`

Run backend tests:

```powershell
cd backend
.\.venv\Scripts\pytest.exe -v
```

### 2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open: `http://localhost:5173`
=======
# Quantum-Graph-Computing-Particle-Trajectory-Reconstruction
A quantum-inspired graph computing platform for particle trajectory reconstruction, detector event analysis, graph neural networks, and classical vs. quantum algorithm experimentation using scientific datasets.
>>>>>>> 758f8f3932441b7b25a5fba73a72d50eb178ee7a
