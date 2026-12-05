import React from 'react';
import './SpaceLogoAnim.scss';

interface SpaceLogoAnimProps {
  showTagline?: boolean;
  className?: string;
}

export const SpaceLogoAnim: React.FC<SpaceLogoAnimProps> = ({
  showTagline = true,
  className = '',
}) => {
  return (
    <div className={`c-space-logo-anim ${className}`}>
      <div className="c-space-logo-anim__brand">
        {/* Animated Brand Typography */}
        <div className="c-space-logo-anim__text">
          <span className="c-space-logo-anim__title">SPACE</span>
          <span className="c-space-logo-anim__subtitle">INTERRIOZ</span>
        </div>

        {/* Animated Swatch Color Blocks */}
        <div className="c-space-logo-anim__swatches">
          <span className="c-space-logo-anim__block c-space-logo-anim__block--orange"></span>
          <span className="c-space-logo-anim__block c-space-logo-anim__block--yellow"></span>
          <span className="c-space-logo-anim__block c-space-logo-anim__block--green"></span>
          <span className="c-space-logo-anim__block c-space-logo-anim__block--cyan"></span>
          <span className="c-space-logo-anim__block c-space-logo-anim__block--blue"></span>
          <span className="c-space-logo-anim__block c-space-logo-anim__block--magenta"></span>
        </div>
      </div>

      {showTagline && (
        <div className="c-space-logo-anim__tagline">
          DESIGN, INNOVATION &amp; BUILD
        </div>
      )}
    </div>
  );
};
