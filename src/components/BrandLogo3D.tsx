import type { MouseEvent } from 'react';
import { useState } from 'react';
import { AGENCY_CONFIG } from '../config/agency';

interface BrandLogo3DProps {
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

const EXTRUSION_LAYERS_HERO = [
  { offset: 1, color: '#60A5FA' },
  { offset: 2, color: '#3B82F6' },
  { offset: 3, color: '#1D4ED8' },
  { offset: 4, color: '#1E40AF' },
  { offset: 5, color: '#1E3A8A' },
  { offset: 6, color: '#0F294E' },
  { offset: 7, color: '#0A1E3A' },
  { offset: 8, color: '#061224' },
];

function IceSparkle({ className, color = '#FFFFFF' }: { className: string; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
        fill={color}
      />
    </svg>
  );
}

export function BrandLogo3D({ variant = 'header', className = '' }: BrandLogo3DProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const label = AGENCY_CONFIG.name;

  function handleMouseMove(e: MouseEvent<HTMLSpanElement>) {
    if (variant !== 'hero') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 16 });
  }

  function handleMouseLeave() {
    if (variant !== 'hero') return;
    setTilt({ rx: 0, ry: 0 });
  }

  if (variant === 'hero') {
    return (
      <span
        dir="ltr"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`logo-3d-stage relative inline-flex flex-col items-start select-none ${className}`}
      >
        {/* Cool luminous ice-blue halo behind the sculpted emblem */}
        <span
          aria-hidden="true"
          className="logo-3d-aura pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.34)_0%,rgba(29,78,216,0.16)_48%,transparent_76%)] blur-xl"
        />

        <span
          className="logo-3d-tilt relative inline-flex items-center gap-3.5 sm:gap-5"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <span className="logo-3d-float inline-flex items-center gap-3.5 sm:gap-5">
            {/* Sculpted royal automotive crest with orbiting tourbillon ring */}
            <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="logo-crest-orbit absolute inset-0 h-full w-full opacity-80"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="29"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="0.95"
                  strokeDasharray="6 7"
                />
                <circle cx="32" cy="3" r="1.9" fill="#FFFFFF" />
                <circle cx="32" cy="61" r="1.4" fill="#60A5FA" />
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 44 44"
                className="relative h-10 w-10 drop-shadow-[0_10px_18px_rgba(6,18,36,0.85)] sm:h-12 sm:w-12"
              >
                <defs>
                  <linearGradient id="oussa-crest-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="28%" stopColor="#DBEAFE" />
                    <stop offset="56%" stopColor="#3B82F6" />
                    <stop offset="82%" stopColor="#E0F2FE" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                  <linearGradient id="oussa-crest-depth" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1D4ED8" />
                    <stop offset="100%" stopColor="#061224" />
                  </linearGradient>
                  <radialGradient id="oussa-crest-core" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#1E3A8A" />
                    <stop offset="100%" stopColor="#07192F" />
                  </radialGradient>
                </defs>

                {/* Extruded 3D sapphire base */}
                <path
                  d="M22 4 L39 13.8 L39 31.8 L22 41.6 L5 31.8 L5 13.8 Z"
                  fill="url(#oussa-crest-depth)"
                  transform="translate(0, 2.4)"
                />
                {/* Primary chrome-platinum bevel shield */}
                <path
                  d="M22 2.5 L38.5 12 L38.5 30.5 L22 40 L5.5 30.5 L5.5 12 Z"
                  fill="url(#oussa-crest-core)"
                  stroke="url(#oussa-crest-chrome)"
                  strokeWidth="2.4"
                />
                {/* Inner engraved filigree frame */}
                <path
                  d="M22 7.5 L33.5 14 L33.5 28.5 L22 35 L10.5 28.5 L10.5 14 Z"
                  fill="none"
                  stroke="#93C5FD"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                {/* Cardinal diamond accents */}
                <path d="M22 5.2 L23.4 7 L22 8.8 L20.6 7 Z" fill="#FFFFFF" />
                <path d="M22 33.7 L23.4 35.5 L22 37.3 L20.6 35.5 Z" fill="#93C5FD" />
                {/* Sculpted monogram O ring */}
                <circle
                  cx="22"
                  cy="21.2"
                  r="6.8"
                  fill="none"
                  stroke="url(#oussa-crest-chrome)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="22"
                  cy="21.2"
                  r="3.2"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.55"
                  strokeWidth="0.8"
                />
              </svg>

              <IceSparkle className="logo-3d-sparkle-1 absolute -top-0.5 -right-0.5 h-3.5 w-3.5 drop-shadow-[0_0_8px_rgba(255,255,255,0.95)]" />
            </span>

            {/* Extruded 8-layer chiseled 3D sapphire & platinum wordmark */}
            <span className="logo-3d-wordmark relative inline-block font-display text-[2.25rem] font-bold tracking-[0.18em] leading-none sm:text-[3.1rem] lg:text-[3.75rem]">
              {EXTRUSION_LAYERS_HERO.map((layer) => (
                <span
                  key={layer.offset}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 select-none whitespace-nowrap"
                  style={{
                    color: layer.color,
                    transform: `translate(${layer.offset * 0.52}px, ${layer.offset * 0.92}px)`,
                  }}
                >
                  {label}
                </span>
              ))}
              <span className="logo-3d-face relative block whitespace-nowrap">
                {label}
              </span>
              <IceSparkle className="logo-3d-sparkle-2 absolute -top-1.5 right-4 h-3 w-3 drop-shadow-[0_0_8px_rgba(255,255,255,0.95)] sm:h-4 sm:w-4" />
            </span>
          </span>
        </span>

        {/* Animated specular light beam beneath the wordmark */}
        <span
          aria-hidden="true"
          className="relative mt-2.5 h-[2px] w-full max-w-[300px] overflow-hidden rounded-full bg-gradient-to-r from-[#60A5FA]/50 via-[#DBEAFE]/70 to-transparent sm:max-w-[420px]"
        >
          <span className="logo-3d-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
        </span>

        <span
          aria-hidden="true"
          className="mt-1.5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.34em] text-[#DBEAFE] uppercase sm:text-[11px]"
        >
          <span className="h-1 w-1 rotate-45 bg-white" />
          <span>Prestige · Maroc</span>
        </span>
      </span>
    );
  }

  const isHeader = variant === 'header';

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <span className="relative inline-flex items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          className={
            isHeader
              ? 'h-6 w-6 shrink-0 drop-shadow-[0_2px_6px_rgba(10,37,64,0.28)] sm:h-7 sm:w-7'
              : 'h-7 w-7 shrink-0 drop-shadow-[0_3px_10px_rgba(96,165,250,0.4)]'
          }
        >
          <defs>
            <linearGradient
              id={isHeader ? 'oussa-hdr-royal' : 'oussa-ftr-chrome'}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              {isHeader ? (
                <>
                  <stop offset="0%" stopColor="#0A2540" />
                  <stop offset="40%" stopColor="#1D4ED8" />
                  <stop offset="75%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#0A2540" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#DBEAFE" />
                  <stop offset="70%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </>
              )}
            </linearGradient>
          </defs>
          <path
            d="M18 3.5 L31.5 11.2 L31.5 26.2 L18 33.9 L4.5 26.2 L4.5 11.2 Z"
            fill={isHeader ? '#0A2540' : '#061224'}
            transform="translate(0, 1.5)"
          />
          <path
            d="M18 2 L31 9.5 L31 24.5 L18 32 L5 24.5 L5 9.5 Z"
            fill={isHeader ? '#FFFFFF' : '#0F294E'}
            stroke={`url(#${isHeader ? 'oussa-hdr-royal' : 'oussa-ftr-chrome'})`}
            strokeWidth="2.1"
          />
          <path
            d="M18 6 L27.5 11.5 L27.5 22.5 L18 28 L8.5 22.5 L8.5 11.5 Z"
            fill="none"
            stroke={isHeader ? '#1D4ED8' : '#93C5FD'}
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
          <circle
            cx="18"
            cy="17"
            r="5.2"
            fill="none"
            stroke={`url(#${isHeader ? 'oussa-hdr-royal' : 'oussa-ftr-chrome'})`}
            strokeWidth="2.1"
          />
        </svg>
        <IceSparkle
          color={isHeader ? '#1D4ED8' : '#FFFFFF'}
          className="logo-3d-sparkle-hdr absolute -top-0.5 -right-0.5 h-2.5 w-2.5 drop-shadow-[0_0_6px_rgba(96,165,250,0.85)]"
        />
      </span>

      <span
        className={`relative inline-block font-display font-bold tracking-[0.17em] leading-none whitespace-nowrap ${
          isHeader
            ? 'logo-3d-compact-navy text-xl sm:text-[1.6rem]'
            : 'logo-3d-compact text-2xl sm:text-[1.9rem]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 whitespace-nowrap ${
            isHeader ? 'text-[#CBD5E1]' : 'text-[#061224]'
          }`}
          style={{ transform: 'translate(1.4px, 2.8px)' }}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 whitespace-nowrap ${
            isHeader ? 'text-[#93C5FD]' : 'text-[#1E3A8A]'
          }`}
          style={{ transform: 'translate(0.9px, 1.8px)' }}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 whitespace-nowrap ${
            isHeader ? 'text-[#1E40AF]' : 'text-[#3B82F6]'
          }`}
          style={{ transform: 'translate(0.4px, 0.9px)' }}
        >
          {label}
        </span>
        <span
          className={`${
            isHeader ? 'logo-3d-face-navy' : 'logo-3d-face'
          } relative block whitespace-nowrap`}
        >
          {label}
        </span>
      </span>
    </span>
  );
}
