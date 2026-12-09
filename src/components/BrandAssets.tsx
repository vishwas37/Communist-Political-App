import { useState } from 'react';
import type { OrgId } from '../types';

export function CpimlFlagMark({
  className = 'w-9 h-6',
  monochrome = false,
}: {
  className?: string;
  monochrome?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="64"
        height="44"
        rx="4"
        fill={monochrome ? 'currentColor' : '#C8102E'}
      />
      {/* Five-pointed star */}
      <polygon
        points="15,8 16.5,12.5 21.2,12.5 17.4,15.3 18.8,19.8 15,17 11.2,19.8 12.6,15.3 8.8,12.5 13.5,12.5"
        fill="#FFFFFF"
      />
      {/* Stylized Sickle */}
      <path
        d="M35.5 29.5c5.2-1.8 8.3-7.4 6.5-12.7-1.1-3.3-3.9-5.8-7.4-6.4 2.4 1.6 3.9 4.5 3.4 7.7-.6 4.1-4.3 7-8.4 6.6l-1.5 1.5 2.4 2.4 1.4-1.4c1.2.4 2.4.5 3.6.3z"
        fill="#FFFFFF"
      />
      {/* Stylized Hammer */}
      <path
        d="M26.5 16.2l3.8-3.8 12.4 12.4-2.2 2.2-10.2-10.2-1.6 1.6-2.2-2.2z"
        fill="#FFFFFF"
      />
      <rect
        x="23.2"
        y="27.2"
        width="4.4"
        height="9.2"
        rx="1.2"
        transform="rotate(45 23.2 27.2)"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function CpimlEmblemWatermark({ className = 'w-48 h-48' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="1" />
      <polygon
        points="60,22 65.5,38 82.5,38 68.8,48 74,64 60,54 46,64 51.2,48 37.5,38 54.5,38"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M42 82L78 46M52 88c13 2 26-7 28-20"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OrgEmblem({
  orgId,
  size = 40,
  className = '',
}: {
  orgId: OrgId;
  size?: number;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = `/assets/orgs/${orgId.toLowerCase()}.svg`;

  if (!imgFailed) {
    return (
      <img
        src={src}
        alt={`${orgId} emblem`}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`rounded-lg shrink-0 object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className={`rounded-lg bg-[#C8102E] text-white font-code font-semibold text-xs flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {orgId.slice(0, 3)}
    </div>
  );
}

/**
 * Deterministic crisp vector QR code built from the member ID string.
 * Designed for rally/conference check-in presentation with sharp finder patterns.
 */
export function MembershipQRCode({
  value,
  size = 88,
}: {
  value: string;
  size?: number;
}) {
  const gridSize = 21;
  const cells: boolean[][] = Array.from({ length: gridSize }, () =>
    Array(gridSize).fill(false),
  );

  // Draw standard 7x7 QR finder patterns at top-left, top-right, bottom-left
  const drawFinder = (startR: number, startC: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        cells[startR + r][startC + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, gridSize - 7);
  drawFinder(gridSize - 7, 0);

  // Timing patterns
  for (let i = 8; i < gridSize - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  // Deterministic hash-seeded data modules
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const inTL = r < 8 && c < 8;
      const inTR = r < 8 && c >= gridSize - 8;
      const inBL = r >= gridSize - 8 && c < 8;
      if (inTL || inTR || inBL || r === 6 || c === 6) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      cells[r][c] = ((hash >>> 0) % 100) < 48;
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${gridSize + 2} ${gridSize + 2}`}
      className="bg-white rounded-lg p-1.5 shadow-sm"
      role="img"
      aria-label={`Membership QR Code for ${value}`}
    >
      <rect width={gridSize + 2} height={gridSize + 2} fill="#FFFFFF" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c + 1}
              y={r + 1}
              width="0.96"
              height="0.96"
              fill="#111111"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F7F7F5] border border-[#E5E5E5] text-[#555555] p-6 text-center ${className}`}
      >
        <CpimlFlagMark className="w-10 h-7 mb-2 opacity-80" />
        <span className="text-xs font-medium tracking-wide text-[#555555]">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
