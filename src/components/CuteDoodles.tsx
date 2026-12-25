/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

/**
 * Cute, soft, pastel illustrated SVG doodles inspired by cozy planners and digital journals.
 */

export function DoodleStar({ className = 'w-4 h-4 text-[#FBE188]', fill = 'currentColor' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C12.4 6.8 15.2 9.6 20 10C15.2 10.4 12.4 13.2 12 18C11.6 13.2 8.8 10.4 4 10C8.8 9.6 11.6 6.8 12 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSprout({ className = 'w-4 h-4 text-[#84BD93]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21V12M12 12C12 7.5 7.5 7 6 7C6 11 9 12 12 12ZM12 12C12 8 16 7.5 18 7.5C18 11.5 15 12 12 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6" cy="18" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="18" cy="18" r="1.5" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export function DoodleHeart({ className = 'w-4 h-4 text-[#F2A2B5]', fill = 'currentColor' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleCloud({ className = 'w-5 h-4 text-[#BAD7F2]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"
        opacity="0.85"
      />
    </svg>
  );
}

export function DoodleFlower({ className = 'w-4 h-4 text-[#F7AEC3]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="7" r="3.2" opacity="0.8" />
      <circle cx="17" cy="12" r="3.2" opacity="0.8" />
      <circle cx="12" cy="17" r="3.2" opacity="0.8" />
      <circle cx="7" cy="12" r="3.2" opacity="0.8" />
      <circle cx="12" cy="12" r="2.8" fill="#FFF0BD" />
    </svg>
  );
}

export function DoodleSparkle({ className = 'w-4 h-4 text-[#E6AA5C]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 3V21M3 12H21M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleSun({ className = 'w-5 h-5 text-[#F5C75A]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="5" fill="#FFE494" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2V4M12 20V22M4 12H2M22 12H20M5.64 5.64L7.05 7.05M16.95 16.95L18.36 18.36M5.64 18.36L7.05 16.95M16.95 7.05L18.36 5.64"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WashiTape({ className = '' }: { className?: string }) {
  return (
    <div
      className={`h-3 w-14 rounded-xs bg-[#F7DDE5]/60 border-t border-b border-[#F2C1CE]/70 shadow-xs transform -rotate-2 select-none pointer-events-none ${className}`}
    />
  );
}
