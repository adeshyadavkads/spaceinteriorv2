'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import './IntroLoader.scss';

interface IntroLoaderProps {
  onComplete?: () => void;
  videoSrc?: string;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({
  onComplete,
  videoSrc = '/logoloader.mp4',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFinish = useCallback(() => {
    setIsFadingOut(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 600);
  }, [onComplete]);

  useEffect(() => {
    // Fallback auto-dismiss after 6 seconds in case video doesn't end
    const timer = setTimeout(() => {
      handleFinish();
    }, 6000);

    return () => clearTimeout(timer);
  }, [handleFinish]);

  if (!isVisible) return null;

  return (
    <div className={`c-intro-loader ${isFadingOut ? 'c-intro-loader--fading' : ''}`}>
      <div className="c-intro-loader__video-wrapper">
        <video
          ref={videoRef}
          className="c-intro-loader__video"
          autoPlay
          muted
          playsInline
          onEnded={handleFinish}
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <button
        className="c-intro-loader__skip"
        onClick={handleFinish}
        aria-label="Skip introduction animation"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
};
