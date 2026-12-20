import React from 'react';

interface QgTrackLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Original geometric vector mark for QG-TRACK:
 * circular detector ring, central collision vertex, helical particle tracks,
 * and distinctive parrot-green particle marker.
 */
export const QgTrackLogo: React.FC<QgTrackLogoProps> = ({
  size = 32,
  showWordmark = false,
  className = '',
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="QG-TRACK detector emblem"
        className="shrink-0"
      >
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="#70418A"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle
          cx="32"
          cy="32"
          r="20.5"
          stroke="#F2EDF5"
          strokeWidth="1.6"
          strokeOpacity="0.88"
        />
        <circle cx="32" cy="32" r="11.5" stroke="#70418A" strokeWidth="1.2" />

        {/* Orbital / helical trajectories */}
        <path
          d="M32 32 C41 18, 52 14, 57 21"
          stroke="#8ED13E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M32 32 C19 25, 10 31, 9 43"
          stroke="#E2EF52"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M32 32 C39 44, 34 55, 22 57"
          stroke="#B9A9BF"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M32 32 C25 18, 28 8, 39 6"
          stroke="#70418A"
          strokeWidth="1.45"
          strokeLinecap="round"
        />

        {/* Central collision point */}
        <circle cx="32" cy="32" r="3.1" fill="#E2EF52" />
        {/* Secondary hit node */}
        <circle cx="11.5" cy="36.8" r="2.1" fill="#E2EF52" />
        {/* Distinctive parrot-green particle marker */}
        <circle
          cx="50.5"
          cy="18"
          r="4.1"
          fill="#8ED13E"
          stroke="#17101D"
          strokeWidth="1.5"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-bold tracking-[0.14em] text-toxic-text">
            QG<span className="text-toxic-parrot">-</span>TRACK
          </span>
          <span className="font-mono text-[0.58rem] tracking-[0.16em] text-toxic-muted uppercase mt-0.5">
            Observatory
          </span>
        </span>
      )}
    </span>
  );
};
