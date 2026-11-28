import React, { useState } from 'react';
import { Product } from '../types';

interface SareeWeaveVisualProps {
  hex: string;
  borderHex: string;
  weaveStyle: Product['weaveStyle'];
  title?: string;
  subtitle?: string;
  mode?: 'drape' | 'macro';
  className?: string;
}

export const SareeWeaveVisual: React.FC<SareeWeaveVisualProps> = ({
  hex,
  borderHex,
  weaveStyle,
  title,
  subtitle,
  mode = 'drape',
  className = '',
}) => {
  const patternId = `weave-${weaveStyle}-${hex.replace('#', '')}-${mode}`;

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{ backgroundColor: hex }}
    >
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          {/* Fine warp & weft textile texture */}
          <pattern id={`${patternId}-threads`} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="0.7" />
            <path d="M 4 0 L 4 8 M 0 4 L 8 4" fill="none" stroke="#000000" strokeOpacity="0.06" strokeWidth="0.5" />
          </pattern>

          {/* Jamdani diamond buti motif */}
          <pattern id={`${patternId}-buti`} width="56" height="56" patternUnits="userSpaceOnUse">
            <polygon
              points="28,16 36,28 28,40 20,28"
              fill="none"
              stroke={borderHex}
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <circle cx="28" cy="28" r="2.2" fill={borderHex} fillOpacity="0.7" />
            <circle cx="0" cy="0" r="1.5" fill={borderHex} fillOpacity="0.35" />
            <circle cx="56" cy="56" r="1.5" fill={borderHex} fillOpacity="0.35" />
          </pattern>

          {/* Floral muslin motif */}
          <pattern id={`${patternId}-floral`} width="64" height="64" patternUnits="userSpaceOnUse">
            <circle cx="32" cy="32" r="2.5" fill={borderHex} fillOpacity="0.75" />
            <ellipse cx="32" cy="24" rx="2.2" ry="4.5" fill={borderHex} fillOpacity="0.4" />
            <ellipse cx="32" cy="40" rx="2.2" ry="4.5" fill={borderHex} fillOpacity="0.4" />
            <ellipse cx="24" cy="32" rx="4.5" ry="2.2" fill={borderHex} fillOpacity="0.4" />
            <ellipse cx="40" cy="32" rx="4.5" ry="2.2" fill={borderHex} fillOpacity="0.4" />
          </pattern>

          {/* Soft fabric drape lighting gradient */}
          <linearGradient id={`${patternId}-fold`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="42%" stopColor="#000000" stopOpacity="0.12" />
            <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Base woven cloth */}
        <rect width="400" height="500" fill={hex} />
        <rect width="400" height="500" fill={`url(#${patternId}-threads)`} />

        {/* Weave motif layer */}
        {(weaveStyle === 'jamdani-buti' || weaveStyle === 'silk-pallu') && (
          <rect width="400" height="500" fill={`url(#${patternId}-buti)`} />
        )}
        {weaveStyle === 'muslin-floral' && (
          <rect width="400" height="500" fill={`url(#${patternId}-floral)`} />
        )}
        {weaveStyle === 'linen-slub' && (
          <g stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1">
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1={(i * 37) % 380}
                y1={(i * 23) % 480}
                x2={((i * 37) % 380) + 28}
                y2={(i * 23) % 480}
              />
            ))}
          </g>
        )}

        {mode === 'drape' ? (
          <>
            {/* Diagonal sculpted saree pallu folds */}
            <path
              d="M 40,0 L 290,0 L 390,500 L 110,500 Z"
              fill="#FFFFFF"
              fillOpacity="0.06"
            />
            <path
              d="M 140,0 Q 210,250 180,500"
              fill="none"
              stroke="#000000"
              strokeOpacity="0.16"
              strokeWidth="18"
            />
            <path
              d="M 210,0 Q 270,250 250,500"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.1"
              strokeWidth="12"
            />
            <path
              d="M 275,0 Q 330,250 320,500"
              fill="none"
              stroke="#000000"
              strokeOpacity="0.18"
              strokeWidth="22"
            />

            {/* Signature Zari / Temple Border (Paad) */}
            <rect x="0" y="422" width="400" height="46" fill={borderHex} fillOpacity="0.88" />
            <rect x="0" y="416" width="400" height="3" fill={borderHex} fillOpacity="0.65" />
            <rect x="0" y="472" width="400" height="2" fill={borderHex} fillOpacity="0.55" />

            {/* Temple edge triangles */}
            <g fill={borderHex} fillOpacity="0.9">
              {Array.from({ length: 20 }).map((_, idx) => (
                <polygon
                  key={idx}
                  points={`${idx * 20},422 ${idx * 20 + 10},410 ${(idx + 1) * 20},422`}
                />
              ))}
            </g>

            {/* Vertical pallu stripes */}
            <rect x="332" y="0" width="22" height="500" fill={borderHex} fillOpacity="0.84" />
            <rect x="322" y="0" width="4" height="500" fill={borderHex} fillOpacity="0.6" />
            <rect x="360" y="0" width="3" height="500" fill={borderHex} fillOpacity="0.55" />
          </>
        ) : (
          <>
            {/* Macro weave inspection view */}
            <rect x="0" y="185" width="400" height="86" fill={borderHex} fillOpacity="0.9" />
            <rect x="0" y="176" width="400" height="4" fill={borderHex} fillOpacity="0.65" />
            <rect x="0" y="276" width="400" height="4" fill={borderHex} fillOpacity="0.65" />
            {Array.from({ length: 16 }).map((_, idx) => (
              <polygon
                key={idx}
                points={`${idx * 25 + 12},198 ${idx * 25 + 20},228 ${idx * 25 + 12},258 ${idx * 25 + 4},228`}
                fill="none"
                stroke={hex}
                strokeOpacity="0.7"
                strokeWidth="1.5"
              />
            ))}
          </>
        )}

        {/* Directional lighting overlay */}
        <rect width="400" height="500" fill={`url(#${patternId}-fold)`} />
      </svg>

      {/* Subtle editorial weave caption */}
      {(title || subtitle) && (
        <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/75 via-black/35 to-transparent text-[#F5EFE6]">
          {subtitle && (
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#F5EFE6]/85">
              {subtitle}
            </p>
          )}
          {title && (
            <p className="font-editorial text-sm sm:text-base leading-snug mt-0.5">
              {title}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackHex?: string;
  fallbackBorderHex?: string;
  weaveStyle?: Product['weaveStyle'];
  title?: string;
  subtitle?: string;
  className?: string;
  eager?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackHex = '#733F50',
  fallbackBorderHex = '#B89563',
  weaveStyle = 'zari-border',
  title,
  subtitle,
  className = '',
  eager = false,
}) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <SareeWeaveVisual
        hex={fallbackHex}
        borderHex={fallbackBorderHex}
        weaveStyle={weaveStyle}
        title={title}
        subtitle={subtitle}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setErrored(true)}
      className={className}
    />
  );
};

export const PaymentMethodBadges: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className={`flex flex-wrap items-center ${compact ? 'gap-2' : 'gap-2.5'}`}>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[#E3D9CB] bg-white text-[11px] font-semibold text-[#2A2024] tracking-wide">
        <span className="w-2 h-2 rounded-[1px] bg-[#E2136E]" aria-hidden="true" />
        bKash
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[#E3D9CB] bg-white text-[11px] font-semibold text-[#2A2024] tracking-wide">
        <span className="w-2 h-2 rounded-[1px] bg-[#F26522]" aria-hidden="true" />
        Nagad
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[#E3D9CB] bg-white text-[11px] font-semibold text-[#2A2024] tracking-wide">
        <span className="w-2 h-2 rounded-[1px] bg-[#526B59]" aria-hidden="true" />
        Cash on Delivery
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[#E3D9CB] bg-white text-[11px] font-semibold text-[#2A2024] tracking-wide">
        <span className="w-2 h-2 rounded-[1px] bg-[#314B70]" aria-hidden="true" />
        Visa / Mastercard
      </span>
    </div>
  );
};
