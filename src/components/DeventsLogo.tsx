import React from 'react';

interface DeventsLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

export const OFFICIAL_LOGO_SRC =
  './assets/aistudio/Picsart_26-12-07_14-03-24-942_c2240b88.png';

/**
 * Official Devents brand logo rendered directly from the user-supplied asset
 * without altering colors, proportions, or mark geometry.
 */
export const DeventsLogo: React.FC<DeventsLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClass =
    size === 'hero'
      ? 'w-[min(94vw,820px)] h-auto aspect-square -mt-[21%] -mb-[23%] drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)]'
      : size === 'lg'
        ? 'h-40 sm:h-48 w-auto -mt-11 -mb-12 sm:-mt-13 sm:-mb-14 drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]'
        : size === 'sm'
          ? 'h-24 sm:h-28 w-auto -my-7 sm:-my-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]'
          : 'h-28 sm:h-32 w-auto -my-8 sm:-my-9 drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]';

  return (
    <span
      className={`inline-flex items-center select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Devents Official Logo"
        className={`${sizeClass} object-contain pointer-events-none select-none`}
      />
    </span>
  );
};

interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Casa Momo-inspired vertical character/line roll animation on hover.
 */
export const RollingText: React.FC<RollingTextProps> = ({
  text,
  className = '',
}) => {
  return (
    <span className={`rolling-link-text ${className}`}>
      <span className="rolling-link-inner">
        <span className="block">{text}</span>
        <span className="rolling-link-clone" aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
};
