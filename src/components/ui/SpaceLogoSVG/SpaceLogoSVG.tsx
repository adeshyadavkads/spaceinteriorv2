'use client';

import React, { useId } from 'react';
import './SpaceLogoSVG.scss';

export const LOGO_DIMENSIONS = {
  width: 410,
  height: 117,
} as const;

export interface LogoSwatch {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

// Exact swatch coordinates & brand colors matching public/Layer_x0020_1.png
export const LOGO_SWATCHES: readonly LogoSwatch[] = [
  { id: 1, x: 248, y: 0, width: 49, height: 40, color: '#E85222' },
  { id: 2, x: 300, y: 0, width: 13, height: 40, color: '#F3986B' },
  { id: 3, x: 316, y: 0, width: 4, height: 40, color: '#264796' },
  { id: 4, x: 323, y: 0, width: 38, height: 40, color: '#97C230' },
  { id: 5, x: 364, y: 0, width: 16, height: 40, color: '#264796' },
  { id: 6, x: 383, y: 0, width: 16, height: 40, color: '#F08365' },
  { id: 7, x: 402, y: 0, width: 8, height: 40, color: '#E5097F' },
] as const;

interface SpaceLogoSVGProps {
  showTagline?: boolean;
  animate?: boolean;
  hideSwatches?: boolean;
  variant?: 'default' | 'light';
  className?: string;
}

export const SpaceLogoSVG: React.FC<SpaceLogoSVGProps> = ({
  showTagline = true,
  animate = false,
  hideSwatches = false,
  variant = 'default',
  className = '',
}) => {
  const uid = useId();
  const spaceClipId = `space-clip-${uid}`;
  const interriozClipId = `interrioz-clip-${uid}`;
  const taglineClipId = `tagline-clip-${uid}`;
  const whiteFilterId = `white-text-${uid}`;
  const viewBoxHeight = showTagline ? LOGO_DIMENSIONS.height : 92;
  const lightTextFilter = variant === 'light' ? `url(#${whiteFilterId})` : undefined;

  return (
    <div
      className={`c-space-logo-svg ${animate ? 'c-space-logo-svg--animated' : ''} ${className}`}
    >
      <svg
        viewBox={`0 0 ${LOGO_DIMENSIONS.width} ${viewBoxHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="c-space-logo-svg__graphic"
        role="img"
        aria-label="SpaceInterrioz - Design, Innovation & Zen"
      >
        <defs>
          <clipPath id={spaceClipId}>
            <rect x="0" y="0" width="240" height="43" />
          </clipPath>
          <clipPath id={interriozClipId}>
            <rect x="0" y="43" width={LOGO_DIMENSIONS.width} height="50" />
          </clipPath>
          <clipPath id={taglineClipId}>
            <rect x="0" y="93" width={LOGO_DIMENSIONS.width} height="24" />
          </clipPath>
          {variant === 'light' && (
            <filter id={whiteFilterId} colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"
              />
            </filter>
          )}
        </defs>

        {/* LINE 1: SPACE WORDMARK */}
        <g className="c-space-logo-svg__space" clipPath={`url(#${spaceClipId})`}>
          <image
            href="/Layer_x0020_1.png"
            x="0"
            y="0"
            width={LOGO_DIMENSIONS.width}
            height={LOGO_DIMENSIONS.height}
          />
        </g>

        {/* LINE 1: THE 7 BRAND COLOR SWATCHES */}
        {!hideSwatches && (
          <g className="c-space-logo-svg__swatches">
            {LOGO_SWATCHES.map((swatch) => (
              <rect
                key={swatch.id}
                className={`c-space-logo-svg__block c-space-logo-svg__block--${swatch.id}`}
                x={swatch.x}
                y={swatch.y}
                width={swatch.width}
                height={swatch.height}
                fill={swatch.color}
              />
            ))}
          </g>
        )}

        {/* LINE 2: INTERRIOZ WORDMARK */}
        <g
          className="c-space-logo-svg__interrioz"
          clipPath={`url(#${interriozClipId})`}
          filter={lightTextFilter}
        >
          <image
            href="/Layer_x0020_1.png"
            x="0"
            y="0"
            width={LOGO_DIMENSIONS.width}
            height={LOGO_DIMENSIONS.height}
          />
        </g>

        {/* LINE 3: TAGLINE DESIGN, INNOVATION & ZEN */}
        {showTagline && (
          <g
            className="c-space-logo-svg__tagline-group"
            clipPath={`url(#${taglineClipId})`}
            filter={lightTextFilter}
          >
            <image
              href="/Layer_x0020_1.png"
              x="0"
              y="0"
              width={LOGO_DIMENSIONS.width}
              height={LOGO_DIMENSIONS.height}
            />
          </g>
        )}
      </svg>
    </div>
  );
};
