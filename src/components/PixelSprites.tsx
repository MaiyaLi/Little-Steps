/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export function CoinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`${className} inline-block select-none pixel-crisp shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer shadow / rim */}
      <rect x="5" y="1" width="6" height="1" fill="#7C4A03" />
      <rect x="5" y="14" width="6" height="1" fill="#7C4A03" />
      <rect x="2" y="4" width="1" height="8" fill="#7C4A03" />
      <rect x="13" y="4" width="1" height="8" fill="#7C4A03" />
      <rect x="3" y="2" width="2" height="2" fill="#7C4A03" />
      <rect x="11" y="2" width="2" height="2" fill="#7C4A03" />
      <rect x="3" y="12" width="2" height="2" fill="#7C4A03" />
      <rect x="11" y="12" width="2" height="2" fill="#7C4A03" />

      {/* Main Gold Body */}
      <rect x="4" y="2" width="8" height="12" fill="#F5C026" />
      <rect x="2" y="4" width="12" height="8" fill="#F5C026" />

      {/* Inner highlight */}
      <rect x="4" y="3" width="8" height="1" fill="#FFF275" />
      <rect x="3" y="4" width="1" height="7" fill="#FFF275" />
      <rect x="4" y="4" width="2" height="2" fill="#FFFFFF" />

      {/* Shading */}
      <rect x="11" y="5" width="2" height="7" fill="#C98B10" />
      <rect x="5" y="12" width="6" height="1" fill="#C98B10" />

      {/* Center star / coin mark */}
      <rect x="7" y="5" width="2" height="6" fill="#8A5A05" />
      <rect x="6" y="7" width="4" height="2" fill="#8A5A05" />
      <rect x="7" y="7" width="2" height="2" fill="#FFF066" />
    </svg>
  );
}

export function DecorationSprite({
  itemId,
  size = 48,
  className = '',
}: {
  itemId: string;
  size?: number;
  className?: string;
}) {
  switch (itemId) {
    case 'flower_pot':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Stem & Leaves */}
          <rect x="11" y="8" width="2" height="7" fill="#2E6930" />
          <rect x="8" y="10" width="3" height="2" fill="#4B9B4E" />
          <rect x="13" y="11" width="3" height="2" fill="#4B9B4E" />
          {/* Blooming Pink Tulip */}
          <rect x="9" y="5" width="6" height="4" fill="#E86A82" />
          <rect x="10" y="4" width="4" height="2" fill="#F48CA0" />
          <rect x="11" y="3" width="2" height="2" fill="#FFAEC0" />
          <rect x="9" y="7" width="1" height="2" fill="#B33E54" />
          <rect x="14" y="7" width="1" height="2" fill="#B33E54" />
          {/* Terracotta Pot */}
          <rect x="7" y="13" width="10" height="2" fill="#C4603B" />
          <rect x="8" y="12" width="8" height="1" fill="#DE7E59" />
          <rect x="8" y="15" width="8" height="6" fill="#A84C2B" />
          <rect x="8" y="15" width="2" height="5" fill="#DE7E59" />
          <rect x="9" y="21" width="6" height="1" fill="#752E15" />
          {/* Soil */}
          <rect x="8" y="14" width="8" height="1" fill="#4A2F1B" />
        </svg>
      );

    case 'garden_flowers':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Grass patch base */}
          <rect x="3" y="18" width="18" height="3" fill="#3D7340" />
          <rect x="5" y="17" width="14" height="1" fill="#589B5B" />
          {/* Stems */}
          <rect x="7" y="12" width="1" height="6" fill="#2E6930" />
          <rect x="12" y="9" width="1" height="9" fill="#2E6930" />
          <rect x="17" y="13" width="1" height="5" fill="#2E6930" />
          {/* Left Flower (Pastel Pink) */}
          <rect x="5" y="10" width="5" height="4" fill="#E87D97" />
          <rect x="6" y="9" width="3" height="6" fill="#F59DB2" />
          <rect x="7" y="11" width="1" height="1" fill="#FFE17D" />
          {/* Center Tall Flower (Buttercup Yellow) */}
          <rect x="10" y="7" width="5" height="4" fill="#F0B832" />
          <rect x="11" y="6" width="3" height="6" fill="#FCE16D" />
          <rect x="12" y="8" width="1" height="1" fill="#8C5311" />
          {/* Right Flower (Lavender/Blue) */}
          <rect x="15" y="11" width="5" height="4" fill="#8E85E6" />
          <rect x="16" y="10" width="3" height="6" fill="#ABA3F2" />
          <rect x="17" y="12" width="1" height="1" fill="#FFF275" />
        </svg>
      );

    case 'wooden_bench':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Bench Backrest Wood Slats */}
          <rect x="3" y="7" width="18" height="2" fill="#A86A3D" />
          <rect x="3" y="7" width="18" height="1" fill="#C98B5D" />
          <rect x="3" y="10" width="18" height="2" fill="#A86A3D" />
          <rect x="3" y="10" width="18" height="1" fill="#C98B5D" />
          {/* Back uprights */}
          <rect x="5" y="6" width="2" height="7" fill="#633C1E" />
          <rect x="17" y="6" width="2" height="7" fill="#633C1E" />
          {/* Bench Seat */}
          <rect x="2" y="13" width="20" height="3" fill="#BD7F4F" />
          <rect x="2" y="13" width="20" height="1" fill="#DBA072" />
          <rect x="2" y="15" width="20" height="1" fill="#7A4924" />
          {/* Wrought Iron / Timber Legs */}
          <rect x="4" y="16" width="2" height="6" fill="#3D291A" />
          <rect x="18" y="16" width="2" height="6" fill="#3D291A" />
          {/* Leg supports */}
          <rect x="3" y="21" width="4" height="1" fill="#24170D" />
          <rect x="17" y="21" width="4" height="1" fill="#24170D" />
          <rect x="6" y="18" width="12" height="1" fill="#3D291A" />
        </svg>
      );

    case 'street_lamp':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Lantern Top Cap */}
          <rect x="10" y="2" width="4" height="1" fill="#2B303A" />
          <rect x="8" y="3" width="8" height="2" fill="#3A404D" />
          {/* Lantern Glass & Warm Glow */}
          <rect x="8" y="5" width="8" height="6" fill="#FFEAA7" />
          <rect x="10" y="6" width="4" height="4" fill="#FFFFFF" />
          {/* Lantern Cage Bars */}
          <rect x="7" y="5" width="1" height="6" fill="#232730" />
          <rect x="16" y="5" width="1" height="6" fill="#232730" />
          <rect x="11" y="5" width="2" height="6" fill="#E59835" />
          {/* Lantern Bottom Bracket */}
          <rect x="9" y="11" width="6" height="2" fill="#3A404D" />
          {/* Iron Pole */}
          <rect x="11" y="13" width="2" height="8" fill="#2B303A" />
          <rect x="11" y="13" width="1" height="8" fill="#4B5363" />
          {/* Base */}
          <rect x="9" y="21" width="6" height="2" fill="#1C2027" />
          <rect x="10" y="20" width="4" height="1" fill="#3A404D" />
        </svg>
      );

    case 'small_tree':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Tree Canopy Shadows */}
          <rect x="4" y="3" width="16" height="12" fill="#27562B" />
          <rect x="2" y="5" width="20" height="8" fill="#27562B" />
          {/* Tree Canopy Mid-tones */}
          <rect x="5" y="2" width="14" height="12" fill="#3E7D43" />
          <rect x="3" y="4" width="18" height="8" fill="#3E7D43" />
          {/* Tree Canopy Highlights */}
          <rect x="7" y="2" width="8" height="4" fill="#58A35E" />
          <rect x="4" y="5" width="5" height="4" fill="#58A35E" />
          <rect x="6" y="3" width="3" height="2" fill="#80C985" />
          {/* Little red apples */}
          <rect x="6" y="7" width="2" height="2" fill="#D63031" />
          <rect x="15" y="6" width="2" height="2" fill="#D63031" />
          <rect x="11" y="10" width="2" height="2" fill="#D63031" />
          {/* Trunk */}
          <rect x="10" y="14" width="4" height="8" fill="#694025" />
          <rect x="10" y="14" width="1" height="8" fill="#8A5A38" />
          <rect x="9" y="21" width="6" height="2" fill="#482914" />
        </svg>
      );

    case 'wooden_fence':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Horizontal rails */}
          <rect x="1" y="9" width="22" height="3" fill="#8F5933" />
          <rect x="1" y="9" width="22" height="1" fill="#B3774D" />
          <rect x="1" y="15" width="22" height="3" fill="#8F5933" />
          <rect x="1" y="15" width="22" height="1" fill="#B3774D" />
          {/* Vertical Pickets */}
          {/* Picket 1 */}
          <rect x="4" y="5" width="4" height="17" fill="#A8683B" />
          <rect x="4" y="5" width="1" height="17" fill="#C98B5D" />
          <rect x="5" y="4" width="2" height="1" fill="#C98B5D" />
          <rect x="7" y="5" width="1" height="17" fill="#6E3E1C" />
          {/* Picket 2 */}
          <rect x="16" y="5" width="4" height="17" fill="#A8683B" />
          <rect x="16" y="5" width="1" height="17" fill="#C98B5D" />
          <rect x="17" y="4" width="2" height="1" fill="#C98B5D" />
          <rect x="19" y="5" width="1" height="17" fill="#6E3E1C" />
          {/* Shadow at base */}
          <rect x="3" y="21" width="6" height="2" fill="#2E4A30" />
          <rect x="15" y="21" width="6" height="2" fill="#2E4A30" />
        </svg>
      );

    case 'pathway_tile':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Flagstone 1 */}
          <rect x="3" y="3" width="8" height="7" fill="#9BA1A6" />
          <rect x="3" y="3" width="8" height="1" fill="#C2C7CC" />
          <rect x="3" y="3" width="1" height="7" fill="#C2C7CC" />
          <rect x="4" y="9" width="7" height="1" fill="#696F75" />
          <rect x="10" y="4" width="1" height="6" fill="#696F75" />
          {/* Flagstone 2 */}
          <rect x="13" y="4" width="8" height="8" fill="#A39786" />
          <rect x="13" y="4" width="8" height="1" fill="#CFC4B4" />
          <rect x="13" y="11" width="8" height="1" fill="#6E6457" />
          {/* Flagstone 3 */}
          <rect x="4" y="13" width="9" height="7" fill="#8C9399" />
          <rect x="4" y="13" width="9" height="1" fill="#BAC0C7" />
          <rect x="4" y="19" width="9" height="1" fill="#5A6066" />
          {/* Flagstone 4 */}
          <rect x="15" y="14" width="6" height="7" fill="#A39786" />
          <rect x="15" y="14" width="6" height="1" fill="#CFC4B4" />
          {/* Tiny moss tufts */}
          <rect x="11" y="9" width="2" height="2" fill="#4D784E" />
          <rect x="12" y="15" width="2" height="1" fill="#4D784E" />
        </svg>
      );

    case 'garden_pond':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Stone Edge Border */}
          <ellipse cx="12" cy="12" rx="10" ry="8" fill="#757D85" />
          <ellipse cx="12" cy="11.5" rx="9.5" ry="7.5" fill="#8C949C" />
          {/* Water Surface */}
          <ellipse cx="12" cy="12" rx="8" ry="6" fill="#3D82A6" />
          <ellipse cx="12" cy="11.5" rx="7.5" ry="5.5" fill="#54A5CF" />
          {/* Water Ripples */}
          <rect x="7" y="10" width="4" height="1" fill="#8CD2F5" />
          <rect x="13" y="13" width="5" height="1" fill="#8CD2F5" />
          <rect x="9" y="13" width="2" height="1" fill="#BEE8FC" />
          {/* Lilypad */}
          <rect x="14" y="9" width="4" height="3" fill="#2E6B33" />
          <rect x="15" y="8" width="2" height="1" fill="#4B9651" />
          {/* Lotus flower */}
          <rect x="16" y="8" width="2" height="2" fill="#FF8FA3" />
          <rect x="17" y="7" width="1" height="1" fill="#FFFFFF" />
        </svg>
      );

    case 'town_sign':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={`pixel-crisp ${className}`}
          fill="none"
        >
          {/* Signboard */}
          <rect x="3" y="4" width="18" height="9" fill="#966038" />
          <rect x="3" y="4" width="18" height="1" fill="#BD845A" />
          <rect x="3" y="4" width="1" height="9" fill="#BD845A" />
          <rect x="3" y="12" width="18" height="1" fill="#5E381C" />
          <rect x="20" y="4" width="1" height="9" fill="#5E381C" />
          {/* Inner board paper/carving */}
          <rect x="5" y="6" width="14" height="5" fill="#E6D3B8" />
          <rect x="7" y="8" width="10" height="1" fill="#694626" />
          {/* Post */}
          <rect x="11" y="13" width="2" height="9" fill="#784723" />
          <rect x="11" y="13" width="1" height="9" fill="#9E6236" />
          <rect x="10" y="21" width="4" height="2" fill="#40230F" />
        </svg>
      );

    default:
      return (
        <div
          style={{ width: size, height: size }}
          className="flex items-center justify-center bg-[#E2DAC9] border-2 border-[#8A7965] rounded text-xs font-pixel"
        >
          ?
        </div>
      );
  }
}

export function CoffeeShopSprite({
  stage,
  className = '',
}: {
  stage: number;
  className?: string;
}) {
  // Stage 0: Empty Plot with boundary markers & blueprint
  if (stage === 0) {
    return (
      <div className={`relative w-full h-full flex flex-col items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full pixel-crisp"
          fill="none"
        >
          {/* Plot dirt ground */}
          <rect x="4" y="12" width="56" height="44" fill="#C9B68F" />
          <rect x="6" y="14" width="52" height="40" fill="#DECAB0" />

          {/* Wooden corner stakes */}
          {/* Top-Left */}
          <rect x="4" y="10" width="3" height="8" fill="#7A4E2B" />
          <rect x="4" y="8" width="3" height="3" fill="#D94141" />
          {/* Top-Right */}
          <rect x="57" y="10" width="3" height="8" fill="#7A4E2B" />
          <rect x="57" y="8" width="3" height="3" fill="#D94141" />
          {/* Bottom-Left */}
          <rect x="4" y="50" width="3" height="8" fill="#7A4E2B" />
          <rect x="4" y="48" width="3" height="3" fill="#D94141" />
          {/* Bottom-Right */}
          <rect x="57" y="50" width="3" height="8" fill="#7A4E2B" />
          <rect x="57" y="48" width="3" height="3" fill="#D94141" />

          {/* Connecting boundary string */}
          <line x1="7" y1="12" x2="57" y2="12" stroke="#FFF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="7" y1="52" x2="57" y2="52" stroke="#FFF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="6" y1="12" x2="6" y2="52" stroke="#FFF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="58" y1="12" x2="58" y2="52" stroke="#FFF" strokeWidth="1" strokeDasharray="3 3" />

          {/* Wooden Crate with Blueprint Roll in center */}
          <rect x="24" y="26" width="16" height="12" fill="#9C6B40" />
          <rect x="24" y="26" width="16" height="2" fill="#BA8554" />
          <rect x="25" y="28" width="14" height="8" fill="#7D512C" />
          <rect x="27" y="30" width="10" height="4" fill="#3D7EAA" />
          <rect x="28" y="31" width="8" height="2" fill="#E2F1FC" />

          {/* Sign in front */}
          <rect x="20" y="42" width="24" height="6" fill="#8A572D" />
          <rect x="22" y="44" width="20" height="2" fill="#EFE5D5" />
          <rect x="31" y="48" width="2" height="5" fill="#5E381C" />
        </svg>
      </div>
    );
  }

  // Stage 1: Foundation (Stone & stacked timber)
  if (stage === 1) {
    return (
      <div className={`relative w-full h-full flex flex-col items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full pixel-crisp"
          fill="none"
        >
          {/* Base stone foundation trench */}
          <rect x="6" y="16" width="52" height="38" fill="#5D636B" />
          <rect x="8" y="18" width="48" height="34" fill="#808891" />
          <rect x="12" y="22" width="40" height="26" fill="#B0A187" />

          {/* Masonry stone blocks along perimeter */}
          {/* Top row */}
          <rect x="8" y="18" width="8" height="4" fill="#99A2AB" />
          <rect x="18" y="18" width="10" height="4" fill="#6B727A" />
          <rect x="30" y="18" width="8" height="4" fill="#99A2AB" />
          <rect x="40" y="18" width="12" height="4" fill="#6B727A" />

          {/* Upright foundation posts */}
          <rect x="10" y="10" width="4" height="16" fill="#8A572D" />
          <rect x="10" y="10" width="1" height="16" fill="#B37845" />
          <rect x="50" y="10" width="4" height="16" fill="#8A572D" />
          <rect x="50" y="10" width="1" height="16" fill="#B37845" />

          {/* Timber wood pile */}
          <rect x="16" y="32" width="16" height="4" fill="#966038" />
          <rect x="16" y="36" width="16" height="4" fill="#784723" />
          <rect x="18" y="28" width="12" height="4" fill="#B3774D" />

          {/* Wheelbarrow / Mortar bucket & hammer */}
          <rect x="38" y="30" width="10" height="8" fill="#4A7596" />
          <rect x="37" y="38" width="3" height="4" fill="#243745" />
          <rect x="46" y="38" width="3" height="4" fill="#243745" />
          <rect x="39" y="32" width="8" height="3" fill="#DCEBF5" />

          {/* Builder's mallet */}
          <rect x="22" y="44" width="6" height="3" fill="#422919" />
          <rect x="24" y="47" width="2" height="5" fill="#8F623F" />
        </svg>
      </div>
    );
  }

  // Stage 2: Framed timber building with roof rafters
  if (stage === 2) {
    return (
      <div className={`relative w-full h-full flex flex-col items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full pixel-crisp"
          fill="none"
        >
          {/* Foundation */}
          <rect x="8" y="48" width="48" height="6" fill="#6B727A" />
          <rect x="8" y="48" width="48" height="2" fill="#99A2AB" />

          {/* Wood walls frame */}
          <rect x="10" y="26" width="44" height="22" fill="#D4B692" />
          <rect x="12" y="28" width="40" height="20" fill="#BA9A74" />

          {/* Vertical Timber studs */}
          <rect x="10" y="26" width="4" height="22" fill="#6E4424" />
          <rect x="22" y="26" width="3" height="22" fill="#6E4424" />
          <rect x="39" y="26" width="3" height="22" fill="#6E4424" />
          <rect x="50" y="26" width="4" height="22" fill="#6E4424" />

          {/* Door framing */}
          <rect x="27" y="34" width="10" height="14" fill="#4A2F1B" />
          <rect x="28" y="35" width="8" height="13" fill="#2B1A0E" />

          {/* Window cutout */}
          <rect x="14" y="33" width="7" height="8" fill="#4A2F1B" />
          <rect x="15" y="34" width="5" height="6" fill="#8CB8C9" />

          {/* Roof rafters structure */}
          <polygon points="32,6 6,26 58,26" fill="#3D6E43" />
          <polygon points="32,8 9,26 55,26" fill="#4E8C56" />

          {/* Exposed wood rafter beams */}
          <line x1="32" y1="6" x2="14" y2="26" stroke="#2B1A0E" strokeWidth="2" />
          <line x1="32" y1="6" x2="32" y2="26" stroke="#2B1A0E" strokeWidth="2" />
          <line x1="32" y1="6" x2="50" y2="26" stroke="#2B1A0E" strokeWidth="2" />

          {/* Work ladder leaning on roof */}
          <line x1="43" y1="18" x2="48" y2="48" stroke="#A86E3B" strokeWidth="2" />
          <line x1="47" y1="19" x2="52" y2="48" stroke="#A86E3B" strokeWidth="2" />
          <line x1="44" y1="24" x2="48" y2="24" stroke="#663E1B" strokeWidth="1" />
          <line x1="45" y1="31" x2="49" y2="31" stroke="#663E1B" strokeWidth="1" />
          <line x1="46" y1="38" x2="50" y2="38" stroke="#663E1B" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // Stage 3: Fully Opened Cozy Café!
  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full pixel-crisp"
        fill="none"
      >
        {/* Chimney on left with warm brick & gentle steam */}
        <rect x="14" y="4" width="6" height="12" fill="#8C4234" />
        <rect x="13" y="3" width="8" height="2" fill="#5E2B21" />
        {/* Steam puffs */}
        <circle cx="16" cy="1" r="1.5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="18" cy="-2" r="2" fill="#FFFFFF" opacity="0.6" />

        {/* Roof Structure */}
        <polygon points="32,8 5,26 59,26" fill="#2E5234" />
        <polygon points="32,9 7,25 57,25" fill="#3D6E45" />

        {/* Shingle texture accents */}
        <line x1="16" y1="20" x2="48" y2="20" stroke="#4E8C58" strokeWidth="1" />
        <line x1="22" y1="15" x2="42" y2="15" stroke="#4E8C58" strokeWidth="1" />

        {/* Main Timber Cabin Walls */}
        <rect x="9" y="25" width="46" height="27" fill="#C79D73" />
        <rect x="9" y="25" width="46" height="2" fill="#E6C29C" />
        <rect x="9" y="50" width="46" height="2" fill="#8A5A35" />

        {/* Stone Foundation Base */}
        <rect x="7" y="52" width="50" height="4" fill="#6B727A" />
        <rect x="7" y="52" width="50" height="1" fill="#99A2AB" />

        {/* Red & Cream Striped Café Awning */}
        <rect x="11" y="27" width="42" height="6" fill="#C93B3B" />
        <rect x="14" y="27" width="5" height="6" fill="#FFF4D9" />
        <rect x="23" y="27" width="5" height="6" fill="#FFF4D9" />
        <rect x="32" y="27" width="5" height="6" fill="#FFF4D9" />
        <rect x="41" y="27" width="5" height="6" fill="#FFF4D9" />
        {/* Awning scalloped bottom */}
        <rect x="11" y="33" width="42" height="1" fill="#8F2424" />

        {/* Warm Golden Windows on Right */}
        <rect x="37" y="36" width="14" height="11" fill="#59371D" />
        <rect x="38" y="37" width="12" height="9" fill="#FFDC6E" />
        {/* Window multipanes */}
        <rect x="43" y="37" width="2" height="9" fill="#59371D" />
        <rect x="38" y="41" width="12" height="1" fill="#59371D" />
        {/* Window warm light glow */}
        <rect x="39" y="38" width="3" height="2" fill="#FFFFFF" />

        {/* Cozy Café Door */}
        <rect x="18" y="36" width="12" height="16" fill="#693D1E" />
        <rect x="19" y="37" width="10" height="14" fill="#8C5229" />
        {/* Door Glass panel */}
        <rect x="21" y="39" width="6" height="5" fill="#FFE899" />
        <rect x="22" y="40" width="2" height="2" fill="#FFFFFF" />
        {/* Brass doorknob */}
        <rect x="27" y="45" width="2" height="2" fill="#FFC83B" />

        {/* Hanging Coffee Mug Sign */}
        <rect x="11" y="36" width="5" height="5" fill="#9C6B38" />
        <rect x="12" y="37" width="3" height="3" fill="#FFF" />
        {/* Tiny mug handle */}
        <rect x="15" y="38" width="1" height="2" fill="#FFF" />

        {/* Flower planter box under window */}
        <rect x="37" y="47" width="14" height="3" fill="#6E3E1C" />
        <circle cx="39" cy="46" r="1.5" fill="#FF7896" />
        <circle cx="43" cy="46" r="1.5" fill="#FFDD66" />
        <circle cx="47" cy="46" r="1.5" fill="#FF7896" />
      </svg>
    </div>
  );
}
