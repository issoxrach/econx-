import React from 'react';
import econexOriginalLogo from '../assets/images/econex_club_logo_1785055834039.jpg';

interface EconexLogoProps {
  className?: string;
  showText?: boolean;
  size?: number | string;
}

export const EconexLogo: React.FC<EconexLogoProps> = ({
  className = '',
  showText = true,
  size = 48,
}) => {
  const numericSize = typeof size === 'number' ? size : parseInt(size, 10) || 48;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Official Exact Econex Club Emblem Image */}
      <img
        src={econexOriginalLogo}
        alt="Econex Club Official Logo"
        style={{ width: numericSize, height: numericSize }}
        className="object-contain shrink-0 rounded-lg shadow-2xs"
      />

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col text-left">
          <span className="text-xl font-extrabold tracking-tight text-[#133A66] leading-none uppercase font-sans">
            ECONEX
          </span>
          <span className="text-xs font-bold tracking-widest text-[#FF4A11] leading-tight uppercase font-sans mt-0.5">
            CLUB
          </span>
        </div>
      )}
    </div>
  );
};

