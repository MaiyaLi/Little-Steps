/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  PlacedDecoration,
  ShopItem,
  Customer,
  PetSystemState,
  CharacterCustomization,
  TownEnvironmentType,
  NpcQuestState,
  CafeAppearanceSettings,
} from '../types/game';
import { CoinIcon } from './PixelSprites';
import { ThreeScene } from '../3d/ThreeScene';
import { GraphicsQualityPreset } from '../utils/graphicsQuality';
import {
  Edit3,
  Check,
  X,
  DoorOpen,
  ShoppingBag,
  Home,
  Coffee,
  Hammer,
  Heart,
  Footprints,
  Palette,
  Eye,
  EyeOff,
  Compass,
} from 'lucide-react';
import { DoodleStar, DoodleFlower, DoodleSprout } from './CuteDoodles';

interface TownViewProps {
  townName: string;
  gold: number;
  currentLocation: 'town' | 'cafe_interior';
  exteriorPhase: number;
  interiorPhase: number;
  isCafeOpen: boolean;
  onToggleCafeOpen: () => void;
  placedDecorations: PlacedDecoration[];
  interiorDecorations: PlacedDecoration[];
  inventory: Record<string, number>;
  interiorInventory: Record<string, number>;
  dailyCustomers: Customer[];
  petState?: PetSystemState;
  characterCustomization?: CharacterCustomization;
  cameraMode?: 'walking' | 'aerial';
  onCameraModeChange?: (mode: 'walking' | 'aerial') => void;
  onOpenCustomizer?: () => void;
  onPetAffection?: () => void;
  onRenameTown: (newName: string) => void;
  onPlaceItem: (gridX: number, gridY: number) => void;
  onMoveItem: (instanceId: string) => void;
  onStoreItem: (instanceId: string) => void;
  onRotateItem?: (instanceId: string) => void;
  onChangePlacedVariant?: (instanceId: string, variant: string) => void;
  onToggleLocation: () => void;
  onNavigate: (tab: any) => void;
  onSelectCustomer: (customerId: string) => void;
  activePlacementItem: ShopItem | null;
  activePlacementRotation: number;
  activePlacementVariant?: string;
  onChangePlacementVariant?: (variant: string) => void;
  movingInstanceId?: string | null;
  onRotatePlacement: () => void;
  onCancelPlacement: () => void;
  cafeTheme?: string;
  cafeAppearance?: CafeAppearanceSettings;
  dailySpecialId?: string;
  onServeCustomerOrder?: (customerId: string, orderItem: any) => void;
  townEnvironment?: TownEnvironmentType;
  npcQuestState?: NpcQuestState;
  onInteractNpc?: (npcId: string) => void;
  onInteractQuestTarget?: (targetId: string) => void;
  isActive?: boolean;
  graphicsQuality?: GraphicsQualityPreset;
}

export function TownView({
  townName,
  gold,
  currentLocation,
  exteriorPhase,
  interiorPhase,
  isCafeOpen,
  onToggleCafeOpen,
  placedDecorations,
  interiorDecorations,
  dailyCustomers,
  petState,
  characterCustomization,
  cameraMode = 'walking',
  onCameraModeChange,
  onOpenCustomizer,
  onPetAffection,
  onRenameTown,
  onPlaceItem,
  onMoveItem,
  onStoreItem,
  onRotateItem,
  onChangePlacedVariant,
  onToggleLocation,
  onNavigate,
  onSelectCustomer,
  activePlacementItem,
  activePlacementRotation,
  activePlacementVariant,
  onChangePlacementVariant,
  movingInstanceId,
  onRotatePlacement,
  onCancelPlacement,
  cafeTheme,
  cafeAppearance,
  dailySpecialId,
  onServeCustomerOrder,
  townEnvironment,
  npcQuestState,
  onInteractNpc,
  onInteractQuestTarget,
  isActive = true,
  graphicsQuality,
}: TownViewProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempTownName, setTempTownName] = useState(townName);
  const [selectedInstanceId, setSelectedInstanceId] = useState<string | null>(null);
  const [zenMode, setZenMode] = useState(false);

  const getTownTitle = () => {
    if (exteriorPhase >= 8 && interiorPhase >= 8) return 'Sanctuary Masterpiece';
    if (exteriorPhase >= 6) return 'Thriving Town';
    if (exteriorPhase >= 4) return 'Bustling Hamlet';
    if (exteriorPhase >= 2) return 'Growing Village';
    return 'Peaceful Meadow';
  };

  const handleSaveName = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = tempTownName.trim();
    if (clean) onRenameTown(clean);
    setIsEditingName(false);
  };

  return (
    <div className="relative flex flex-col h-full w-full max-w-5xl mx-auto p-0 md:p-2 gap-2 min-h-0 select-none">
      {/* Desktop-Only Town Top HUD Bar (Hidden on Mobile to Maximize 3D Viewport) */}
      {!zenMode && (
        <div className="hidden md:flex bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-2.5 sm:p-3 shadow-[0_4px_16px_rgba(101,91,89,0.04)] items-center justify-between gap-2.5 shrink-0 select-none">
          {/* Left: Town Name & Milestone */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center shrink-0 text-xl shadow-xs">
              🏡
            </div>
            <div className="min-w-0">
              {isEditingName ? (
                <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={tempTownName}
                    onChange={(e) => setTempTownName(e.target.value)}
                    maxLength={24}
                    autoFocus
                    className="bg-white border border-[#EAE0D0] px-2.5 py-1 rounded-xl text-xs sm:text-sm font-bold text-[#433835] focus:outline-none focus:ring-2 focus:ring-[#DDF0E3]"
                  />
                  <button
                    type="submit"
                    className="p-1.5 rounded-xl bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] hover:bg-[#CFEBD7] transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingName(false)}
                    className="p-1.5 rounded-xl bg-[#F7DDE5] text-[#8F3E57] border border-[#EFC0CD] hover:bg-[#F2C8D4] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5">
                  <h1 className="text-sm sm:text-base md:text-lg font-bold text-[#433835] font-display tracking-tight truncate">
                    {townName}
                  </h1>
                  <button
                    onClick={() => {
                      setTempTownName(townName);
                      setIsEditingName(true);
                    }}
                    className="text-[#8F817E] hover:text-[#433835] p-1 rounded-lg transition-colors"
                    title="Rename town"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#6F7F68] font-medium">
                <DoodleStar className="w-3 h-3 text-[#F5C75A]" />
                <span>{getTownTitle()}</span>
              </div>
            </div>
          </div>

          {/* Right: Gold Balance & Café Access */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
            {/* Gold Wallet Badge */}
            <div className="flex items-center gap-1.5 bg-[#FFF0BD]/80 border border-[#F5DE88] px-3.5 py-1.5 rounded-2xl shadow-xs">
              <CoinIcon className="w-4 h-4 animate-coin-pop" />
              <span className="font-display text-xs sm:text-sm font-bold text-[#7E570C] tabular-nums">
                {gold} Gold
              </span>
            </div>

            {/* Café Open/Closed Toggle (Only when fully built exterior Phase 8) */}
            {exteriorPhase >= 8 && (
              <button
                onClick={onToggleCafeOpen}
                className={`px-3 py-1.5 rounded-2xl border font-display text-xs font-bold flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[38px] ${
                  isCafeOpen
                    ? 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B]'
                    : 'bg-[#FFE4D1] border-[#F8C6A5] text-[#93481E]'
                }`}
                title="Click to toggle Café Open/Closed"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>{isCafeOpen ? 'Café: Open' : 'Café: Closed'}</span>
              </button>
            )}

            {/* Enter Café / Return to Town / Construct Café Button */}
            {currentLocation === 'cafe_interior' ? (
              <button
                onClick={onToggleLocation}
                className="px-3.5 py-1.5 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#433835] text-xs font-bold font-display flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[38px]"
              >
                <Home className="w-3.5 h-3.5 text-[#7A6B58]" />
                <span>Return to Town</span>
              </button>
            ) : exteriorPhase >= 8 ? (
              <button
                onClick={onToggleLocation}
                className="px-3.5 py-1.5 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#433835] text-xs font-bold font-display flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[38px]"
              >
                <DoorOpen className="w-3.5 h-3.5 text-[#7A6B58]" />
                <span>Enter Café</span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate('cafe')}
                className="px-3.5 py-1.5 rounded-2xl bg-[#FFE4D1] hover:bg-[#F8C6A5] border border-[#F8C6A5] text-[#93481E] text-xs font-bold font-display flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[38px]"
                title="Your café is still being built. Come back when it's ready!"
              >
                <Hammer className="w-3.5 h-3.5" />
                <span>Build Café ({exteriorPhase}/8)</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Interactive 3D Canvas Viewport (Fills Available Height on Mobile) */}
      <div className="relative w-full flex-1 rounded-none md:rounded-3xl overflow-hidden border-0 md:border border-[#EFE4D6] shadow-[0_4px_20px_rgba(101,91,89,0.04)]">
        {/* Mobile Floating Overlay Controls (Unobtrusive & Lightweight) */}
        <div className="flex md:hidden absolute top-2.5 left-2.5 z-20 items-center pointer-events-none">
          {/* Zen View Toggle Button (Allows completely hiding all overlays on mobile) */}
          <button
            onClick={() => setZenMode(!zenMode)}
            className={`p-2 rounded-xl border shadow-xs transition-all active:scale-95 pointer-events-auto ${
              zenMode
                ? 'bg-[#DDF0E3] text-[#285E3B] border-[#BEDDC7]'
                : 'bg-[#FFFDF7]/95 text-[#7A6B58] border-[#EAE0D0] hover:text-[#433835]'
            }`}
            title={zenMode ? 'Exit Zen Mode (Show Controls)' : 'Zen Mode (Hide All Controls)'}
          >
            {zenMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        {/* Active NPC Activity HUD tracker */}
        {npcQuestState?.activeQuest && npcQuestState.activeQuest.status === 'active' && !zenMode && (
          <div
            onClick={() => onInteractNpc?.(npcQuestState.activeQuest!.npcId)}
            className="absolute top-2.5 left-14 md:left-4 z-20 bg-white/95 border border-[#BEDDC7] shadow-xs px-3 py-1.5 rounded-2xl flex items-center gap-2 cursor-pointer hover:bg-white transition-all active:scale-95 pointer-events-auto"
            title="Click to view activity details"
          >
            <div className="w-5 h-5 rounded-lg bg-[#DDF0E3] flex items-center justify-center text-xs text-[#285E3B]">
              ✨
            </div>
            <div className="text-left">
              <span className="text-[9px] uppercase font-bold text-[#285E3B] block leading-tight">
                {npcQuestState.activeQuest.npcName}&apos;s Activity
              </span>
              <span className="text-xs font-bold text-[#433835] block leading-tight">
                {npcQuestState.activeQuest.title}: {npcQuestState.activeQuest.currentCount}/{npcQuestState.activeQuest.targetCount}
              </span>
            </div>
          </div>
        )}

        {/* Legacy Interior Layout Notice if an older item needs moving after café expansion */}
        {currentLocation === 'cafe_interior' &&
          !activePlacementItem &&
          !zenMode &&
          interiorDecorations.some((d) => d.relocationNeeded) && (
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 bg-[#FFF8E6]/95 border border-[#DEB447] text-[#7E570C] px-3 py-1 rounded-2xl text-[11px] font-display font-bold shadow-xs pointer-events-none whitespace-nowrap">
              Tap highlighted furniture to move or store in the expanded hall
            </div>
          )}

        <ThreeScene
          currentLocation={currentLocation}
          exteriorPhase={exteriorPhase}
          interiorPhase={interiorPhase}
          isCafeOpen={isCafeOpen}
          onToggleCafeOpen={onToggleCafeOpen}
          placedDecorations={placedDecorations}
          interiorDecorations={interiorDecorations}
          dailyCustomers={dailyCustomers}
          activePlacementItem={activePlacementItem}
          activePlacementRotation={activePlacementRotation}
          activePlacementVariant={activePlacementVariant}
          onChangePlacementVariant={onChangePlacementVariant}
          selectedInstanceId={selectedInstanceId}
          movingInstanceId={movingInstanceId}
          petState={petState}
          characterCustomization={characterCustomization}
          cameraMode={cameraMode}
          onCameraModeChange={onCameraModeChange}
          onOpenCustomizer={onOpenCustomizer}
          onSelectPet={() => onNavigate('pet')}
          onPetAffection={onPetAffection}
          onSelectPlacedItem={(id) => setSelectedInstanceId(id)}
          onConfirmPlacement={onPlaceItem}
          onRotatePlacement={onRotatePlacement}
          onCancelPlacement={onCancelPlacement}
          onMovePlacedItem={(id) => {
            onMoveItem(id);
            setSelectedInstanceId(null);
          }}
          onStorePlacedItem={(id) => {
            onStoreItem(id);
            setSelectedInstanceId(null);
          }}
          onRotatePlacedItem={onRotateItem}
          onChangePlacedVariant={onChangePlacedVariant}
          onSelectCustomer={onSelectCustomer}
          onEnterCafe={onToggleLocation}
          onExitCafe={onToggleLocation}
          cafeTheme={cafeTheme}
          cafeAppearance={cafeAppearance}
          dailySpecialId={dailySpecialId}
          onServeCustomerOrder={onServeCustomerOrder}
          townEnvironment={townEnvironment}
          npcQuestState={npcQuestState}
          onInteractNpc={onInteractNpc}
          onInteractQuestTarget={onInteractQuestTarget}
          isActive={isActive}
          graphicsQuality={graphicsQuality}
        />
      </div>

      {/* Desktop Exploration Hint (Hidden on mobile to preserve vertical space) */}
      {!zenMode && (
        <div className="hidden sm:flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[#FAF4EB]/80 rounded-2xl border border-[#EAE0D0] text-[#7A6B58] shrink-0">
          <div className="text-[11px] sm:text-xs font-medium flex items-center gap-1.5 min-w-0">
            <Footprints className="w-3.5 h-3.5 text-[#588B69] shrink-0" />
            <span className="truncate">Walk with WASD / Touch Joystick · Step near doors & visitors to interact</span>
          </div>
          <div className="text-[11px] text-[#8F817E] hidden md:block shrink-0">
            🌱 Gentle daily steps make your world grow
          </div>
        </div>
      )}
    </div>
  );
}
