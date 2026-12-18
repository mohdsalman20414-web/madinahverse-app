import React, { useState } from 'react';

interface GeometricEmblemProps {
  className?: string;
}

export const GeometricEmblem: React.FC<GeometricEmblemProps> = ({ className = 'w-10 h-10' }) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#085032" />
        <circle cx="32" cy="31" r="24" stroke="#c59b27" strokeWidth="1.5" />
        <path
          d="M 35 16 A 12 12 0 1 0 43 35 A 9.5 9.5 0 1 1 35 16 Z"
          fill="#c59b27"
        />
        <path
          d="M 32 19 C 30 22 26 24 26 28 L 38 28 C 38 24 34 22 32 19 Z"
          fill="#0f5132"
          stroke="#c59b27"
          strokeWidth="1.4"
        />
        <polygon points="27,29 37,29 44,39 20,39" fill="#c59b27" fillOpacity="0.45" />
        <path
          d="M 18 41 L 32 45 L 46 41 L 43 35 L 32 39 L 21 35 Z"
          fill="#faf7f0"
          stroke="#c59b27"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect x="17" y="48" width="30" height="8" rx="2" fill="#c59b27" />
      </svg>
    );
  }

  return (
    <img
      src="/brand-emblem.png"
      alt="Jannat Ka Safar crescent, dome, open book and Rah-e-Noor emblem"
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`${className} rounded-xl border border-gold/55 bg-[#085032] object-cover`}
    />
  );
};

export const RubElHizbOrnament: React.FC<GeometricEmblemProps> = ({
  className = 'w-28 h-28',
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(60 60)">
        <rect x="-36" y="-36" width="72" height="72" rx="4" stroke="#c59b27" strokeWidth="1.5" strokeOpacity="0.45" />
        <rect
          x="-36"
          y="-36"
          width="72"
          height="72"
          rx="4"
          transform="rotate(45)"
          stroke="#c59b27"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <circle cx="0" cy="0" r="26" stroke="#c59b27" strokeWidth="1.25" strokeOpacity="0.35" />
        <circle cx="0" cy="0" r="4" fill="#c59b27" fillOpacity="0.55" />
      </g>
    </svg>
  );
};
