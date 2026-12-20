import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { QgTrackLogo } from '../brand/QgTrackLogo';

export const TechnicalFooter: React.FC = () => {
  return (
    <footer className="border-t border-toxic-border bg-toxic-dark/95 text-toxic-muted">
      <div className="max-w-[1680px] mx-auto px-4 lg:px-8 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <QgTrackLogo size={34} />
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.12em] text-toxic-text">
              QG-TRACK <span className="text-toxic-border mx-1.5">|</span>
              <span className="font-sans font-normal text-xs text-toxic-muted tracking-normal">
                Quantum Graph Computing for Particle Trajectory Reconstruction
              </span>
            </p>
            <p className="text-xs text-toxic-muted/90 mt-1 max-w-2xl">
              An independent educational and experimental implementation inspired by research
              published by CERN&apos;s Quantum Technology Initiative. Not affiliated with or
              endorsed by CERN.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.72rem] font-mono">
          <Link to="/observatory" className="hover:text-toxic-acid transition-colors">
            /observatory
          </Link>
          <Link to="/research" className="hover:text-toxic-acid transition-colors">
            /research
          </Link>
          <Link to="/docs" className="hover:text-toxic-acid transition-colors">
            /docs
          </Link>
          <a
            href="https://quantum.web.cern.ch/quantum-graph-neural-networks/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-toxic-parrot hover:text-toxic-acid transition-colors"
          >
            CERN QTI Reference
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="border-t border-toxic-border/60 bg-toxic-black/70">
        <div className="max-w-[1680px] mx-auto px-4 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.65rem] tracking-[0.08em] text-toxic-muted/75">
          <span>BUILD: v0.1.0 — PHASE 1 (FOUNDATION &amp; DESIGN SYSTEM)</span>
          <span>PALETTE: ROYAL TOXIC · GEOMETRY PREVIEW ONLY (NO RECONSTRUCTION METRICS YET)</span>
        </div>
      </div>
    </footer>
  );
};
