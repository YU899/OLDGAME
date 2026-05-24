import React from 'react';

interface OptionTileProps {
  onClick?: () => void;
  children?: React.ReactNode;
  badge?: string | number | null;
  disabled?: boolean;
  role?: string;
  ariaLabel?: string;
  className?: string;
  stateClassName?: string; // e.g. success / wrong visual classes
}

/**
 * OptionTile
 * Reusable option card used by games to ensure consistent sizing, spacing and hit-area.
 * - Keeps a fixed min size so tiles don't shrink and cause overlap.
 * - Provides overflow-hidden so inner hover transforms cannot visually overlap neighbours.
 * - Renders an optional small badge (number/letter) in the corner for duplicate-identification.
 */
const OptionTile: React.FC<OptionTileProps> = ({
  onClick,
  children,
  badge = null,
  disabled = false,
  role = 'button',
  ariaLabel,
  className = '',
  stateClassName = '',
}) => {
  return (
    <div className={`relative w-full flex items-center justify-center ${className}`}>
      <button
        onClick={onClick}
        disabled={disabled}
        role={role}
        aria-label={ariaLabel}
        className={`
          relative z-10 bg-transparent rounded-2xl border-2 border-white/20
          px-3 py-3 md:px-4 md:py-4 min-w-[9rem] min-h-[9rem] md:min-w-[12rem] md:min-h-[12rem]
          max-w-[12rem] md:max-w-[14rem] max-h-[12rem] md:max-h-[14rem]
          flex items-center justify-center overflow-hidden transition-transform duration-200
          hover:scale-102 active:scale-95 focus:outline-none ${stateClassName} flex-shrink-0 shadow-lg
        `}
      >
        <div className="w-full h-full flex items-center justify-center">
          {children}
        </div>
      </button>

      {badge !== null && (
        <div className="absolute top-2 right-2 bg-white/90 text-gray-900 text-xs md:text-sm font-bold rounded-full w-6 h-6 md:w-7 md:h-7 flex items-center justify-center shadow">
          {badge}
        </div>
      )}
    </div>
  );
};

export default OptionTile;


