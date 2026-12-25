/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EXTERIOR_PHASES, INTERIOR_PHASES } from '../data/shopCatalog';
import {
  CAFE_MENU_ITEMS,
  CAFE_THEMES,
  WALL_COLOR_OPTIONS,
  FLOOR_MATERIAL_OPTIONS,
  LIGHTING_AMBIANCE_OPTIONS,
  MenuItem,
  MenuCategory,
  getUnlockedMenuItems,
} from '../data/cafeMenuData';
import { CafeAppearanceSettings } from '../types/game';
import { CoinIcon } from './PixelSprites';
import {
  Coffee,
  Hammer,
  DoorOpen,
  Home,
  Palette,
  Check,
  Lock,
  Power,
  Utensils,
  Star,
  Layers,
} from 'lucide-react';
import { DoodleFlower, DoodleStar } from './CuteDoodles';

interface CafeViewProps {
  currentLocation: 'town' | 'cafe_interior';
  exteriorPhase: number;
  interiorPhase: number;
  isCafeOpen: boolean;
  onToggleCafeOpen: () => void;
  gold: number;
  onUpgradeExterior: () => void;
  onUpgradeInterior: () => void;
  onToggleLocation: () => void;
  cafeTheme?: string;
  onSelectCafeTheme?: (themeId: string) => void;
  cafeAppearance?: CafeAppearanceSettings;
  onUpdateCafeAppearance?: (updates: Partial<CafeAppearanceSettings>) => void;
  dailySpecialId?: string;
  onSetDailySpecial?: (itemId: string) => void;
  totalCafeOrdersServed?: number;
}

export function CafeView({
  currentLocation,
  exteriorPhase,
  interiorPhase,
  isCafeOpen,
  onToggleCafeOpen,
  gold,
  onUpgradeExterior,
  onUpgradeInterior,
  onToggleLocation,
  cafeTheme = 'wooden',
  onSelectCafeTheme,
  cafeAppearance,
  onUpdateCafeAppearance,
  dailySpecialId = 'special_autumn_maple',
  onSetDailySpecial,
  totalCafeOrdersServed = 0,
}: CafeViewProps) {
  const [activeTab, setActiveTab] = useState<'exterior' | 'interior' | 'menu' | 'themes'>('exterior');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'all'>('all');

  const isCafeConstructed = exteriorPhase >= 8;

  const nextExtPhase = EXTERIOR_PHASES.find((p) => p.phase === exteriorPhase + 1);
  const canAffordExt = nextExtPhase ? gold >= nextExtPhase.cost : false;
  const neededExt = nextExtPhase ? Math.max(0, nextExtPhase.cost - gold) : 0;

  const nextIntPhase = INTERIOR_PHASES.find((p) => p.phase === interiorPhase + 1);
  const canAffordInt = nextIntPhase ? gold >= nextIntPhase.cost : false;
  const neededInt = nextIntPhase ? Math.max(0, nextIntPhase.cost - gold) : 0;

  const currentThemeObj = CAFE_THEMES.find((t) => t.id === cafeTheme) || CAFE_THEMES[0];
  const dailySpecialItem = CAFE_MENU_ITEMS.find((item) => item.id === dailySpecialId) || CAFE_MENU_ITEMS[0];
  const unlockedItems = getUnlockedMenuItems(interiorPhase);

  const categories: { id: MenuCategory | 'all'; label: string; icon: string }[] = [
    { id: 'all', label: 'All Items', icon: '🍽️' },
    { id: 'coffee', label: 'Coffee', icon: '☕' },
    { id: 'tea', label: 'Tea', icon: '🍵' },
    { id: 'drinks', label: 'Drinks', icon: '🧃' },
    { id: 'breakfast', label: 'Breakfast', icon: '🥞' },
    { id: 'meals', label: 'Meals', icon: '🍝' },
    { id: 'bakery', label: 'Bakery', icon: '🥐' },
    { id: 'desserts', label: 'Desserts', icon: '🍰' },
    { id: 'specials', label: 'Specials', icon: '✨' },
  ];

  const filteredMenuItems = selectedCategory === 'all'
    ? CAFE_MENU_ITEMS
    : CAFE_MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto p-2 sm:p-3 gap-3 sm:gap-3.5 select-none touch-pan-y">
      {/* Top Banner: Café Identity & Operational Status */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-[#285E3B] shadow-xs shrink-0">
            <Coffee className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <h2 className="font-display text-sm sm:text-lg font-bold text-[#433835]">
                Little Steps Café
              </h2>
              <span className="px-2 py-0.5 rounded-xl text-[10px] font-display font-bold bg-[#FFF0BD]/80 border border-[#F5DE88] text-[#7E570C]">
                {isCafeConstructed ? 'Phase 8/8' : `Phase ${exteriorPhase}/8`}
              </span>
              {isCafeConstructed && (
                <span className="px-2 py-0.5 rounded-xl text-[10px] font-display font-bold bg-[#DDF0E3] border border-[#BEDDC7] text-[#285E3B]">
                  {currentThemeObj.name}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-[#7A6B58] mt-0.5 truncate sm:text-clip">
              {isCafeConstructed
                ? `${unlockedItems.length}/${CAFE_MENU_ITEMS.length} dishes · ${totalCafeOrdersServed} served`
                : "Complete Phase 8 to welcome guests inside!"}
            </p>
          </div>
        </div>

        {/* Operational Toggle & Step Inside */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {isCafeConstructed && (
            <button
              onClick={onToggleCafeOpen}
              className={`flex-1 sm:flex-none px-3.5 py-2 rounded-2xl border font-display text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[44px] ${
                isCafeOpen
                  ? 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B]'
                  : 'bg-[#FFE4D1] border-[#F8C6A5] text-[#93481E]'
              }`}
              title="Toggle whether visitors can enter and order"
            >
              <Power className="w-3.5 h-3.5" />
              <span>{isCafeOpen ? 'Open' : 'Closed'}</span>
            </button>
          )}

          {isCafeConstructed ? (
            <button
              onClick={onToggleLocation}
              className="flex-1 sm:flex-none px-4 py-2 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#433835] text-xs font-bold font-display flex items-center justify-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[44px]"
            >
              {currentLocation === 'town' ? (
                <>
                  <DoorOpen className="w-4 h-4 text-[#7A6B58]" />
                  <span>Enter</span>
                </>
              ) : (
                <>
                  <Home className="w-4 h-4 text-[#7A6B58]" />
                  <span>Town</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={onToggleLocation}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-xs font-bold font-display text-[#7A6B58] min-h-[44px] transition-transform active:scale-95"
              title="Your café is still being built. Come back when it's ready!"
            >
              <Lock className="w-3.5 h-3.5 text-[#8F817E]" />
              <span>Interior ({exteriorPhase}/8)</span>
            </button>
          )}
        </div>
      </div>

      {/* Building In-Progress Alert Notice if Phase < 8 */}
      {!isCafeConstructed && (
        <div className="bg-[#FFF8E6] border border-[#F5DE88] rounded-3xl p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3 text-xs text-[#7E570C] shadow-xs">
          <Hammer className="w-4 h-4 sm:w-5 sm:h-5 text-[#B8860B] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-bold font-display block text-xs sm:text-sm text-[#5C3B07]">
              Café Construction In Progress (Phase {exteriorPhase}/8)
            </span>
            Complete all 8 exterior phases below to open your signature café doors and unlock the interior!
          </div>
        </div>
      )}

      {/* Tabs: Exterior, Interior, Menu & Kitchen, Themes */}
      <div className="flex items-center gap-1.5 border-b border-[#EFE4D6] pb-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('exterior')}
          className={`px-3 sm:px-4 py-2 rounded-2xl font-display text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all min-h-[40px] ${
            activeTab === 'exterior'
              ? 'bg-[#FFE4D1] text-[#93481E] border border-[#F8C6A5] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB]'
          }`}
        >
          <Hammer className="w-4 h-4" />
          <span>Exterior ({exteriorPhase}/8)</span>
        </button>

        <button
          onClick={() => setActiveTab('interior')}
          className={`px-3 sm:px-4 py-2 rounded-2xl font-display text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all min-h-[40px] ${
            activeTab === 'interior'
              ? 'bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Interior ({interiorPhase}/8)</span>
          {!isCafeConstructed && <Lock className="w-3 h-3 text-[#B8860B]" />}
        </button>

        <button
          onClick={() => setActiveTab('menu')}
          className={`px-3 sm:px-4 py-2 rounded-2xl font-display text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all min-h-[40px] ${
            activeTab === 'menu'
              ? 'bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB]'
          }`}
        >
          <Utensils className="w-4 h-4" />
          <span>Menu ({unlockedItems.length}/{CAFE_MENU_ITEMS.length})</span>
          {!isCafeConstructed && <Lock className="w-3 h-3 text-[#B8860B]" />}
        </button>

        <button
          onClick={() => setActiveTab('themes')}
          className={`px-4 py-2 rounded-2xl font-display text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all min-h-[38px] ${
            activeTab === 'themes'
              ? 'bg-[#E8E0F7] text-[#5A3C8B] border border-[#D4C3EF] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB]'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Themes</span>
          {!isCafeConstructed && <Lock className="w-3 h-3 text-[#B8860B]" />}
        </button>
      </div>

      {/* Exterior 8-Phase Content */}
      {activeTab === 'exterior' && (
        <div className="flex flex-col gap-3.5">
          {/* Current & Next Upgrade Card */}
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#F5EFE6] flex-wrap gap-2">
              <div>
                <span className="text-[11px] text-[#8F817E] font-medium block">
                  Current Exterior Architecture
                </span>
                <h3 className="text-sm sm:text-base font-bold font-display text-[#433835]">
                  Phase {exteriorPhase}: {EXTERIOR_PHASES[exteriorPhase - 1]?.title}
                </h3>
              </div>
              {nextExtPhase ? (
                <div className="text-right">
                  <span className="text-[11px] text-[#8F817E] block">Next Phase Cost</span>
                  <div className="flex items-center gap-1 font-display text-sm font-bold text-[#7E570C]">
                    <span>{nextExtPhase.cost} Gold</span>
                    <CoinIcon className="w-4 h-4" />
                  </div>
                </div>
              ) : (
                <span className="px-3 py-1 bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] rounded-xl text-xs font-bold font-display">
                  Grand Opening Complete!
                </span>
              )}
            </div>

            <p className="text-xs text-[#7A6B58] leading-relaxed">
              {EXTERIOR_PHASES[exteriorPhase - 1]?.description}
            </p>

            {nextExtPhase && (
              <div className="pt-2.5 border-t border-[#F5EFE6] flex items-center justify-between gap-3 flex-wrap">
                <div className="text-xs text-[#7A6B58]">
                  {canAffordExt ? (
                    <span className="text-[#285E3B] font-semibold">
                      You have enough Gold to begin construction!
                    </span>
                  ) : (
                    <span>Need {neededExt} more Gold to construct.</span>
                  )}
                </div>
                <button
                  onClick={onUpgradeExterior}
                  disabled={!canAffordExt}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold font-display flex items-center gap-1.5 transition-transform active:scale-95 min-h-[40px] ${
                    canAffordExt
                      ? 'bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] shadow-xs'
                      : 'bg-[#FAF4EB] text-[#8F817E] border border-[#EAE0D0] cursor-not-allowed'
                  }`}
                >
                  <Hammer className="w-3.5 h-3.5" />
                  <span>
                    Construct Phase {nextExtPhase.phase} ({nextExtPhase.cost}G)
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* All 8 Exterior Phases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {EXTERIOR_PHASES.map((p) => {
              const isUnlocked = exteriorPhase >= p.phase;
              const isNext = exteriorPhase + 1 === p.phase;
              return (
                <div
                  key={p.phase}
                  className={`p-3.5 rounded-3xl border flex items-start gap-3 transition-all ${
                    isUnlocked
                      ? 'bg-[#FFFFFF] border-[#BEDDC7] shadow-xs'
                      : isNext
                      ? 'bg-[#FFF8F3] border-[#FCE2D2]'
                      : 'bg-[#FAF4EB] border-[#EAE0D0] opacity-60'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-2xl flex items-center justify-center shrink-0 font-display text-xs font-bold ${
                      isUnlocked
                        ? 'bg-[#DDF0E3] text-[#285E3B]'
                        : isNext
                        ? 'bg-[#FFE4D1] text-[#93481E]'
                        : 'bg-[#EAE0D0] text-[#7A6B58]'
                    }`}
                  >
                    {isUnlocked ? <Check className="w-4 h-4" /> : p.phase}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#433835] font-display truncate">
                      Level {p.phase}: {p.title}
                    </h4>
                    <p className="text-[11px] text-[#7A6B58] line-clamp-2 mt-0.5">
                      {p.description}
                    </p>
                    {!isUnlocked && (
                      <span className="text-[10px] font-display text-[#7E570C] font-bold mt-1 block">
                        Cost: {p.cost} Gold
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Interior 8-Phase Content */}
      {activeTab === 'interior' && (
        <div className="flex flex-col gap-3.5">
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#F5EFE6] flex-wrap gap-2">
              <div>
                <span className="text-[11px] text-[#8F817E] font-medium block">
                  Current Interior Capacity
                </span>
                <h3 className="text-sm sm:text-base font-bold font-display text-[#433835]">
                  Interior Phase {interiorPhase}: {INTERIOR_PHASES[interiorPhase - 1]?.title}
                </h3>
              </div>
              {nextIntPhase ? (
                <div className="text-right">
                  <span className="text-[11px] text-[#8F817E] block">Upgrade Cost</span>
                  <div className="flex items-center gap-1 font-display text-sm font-bold text-[#7E570C]">
                    <span>{nextIntPhase.cost} Gold</span>
                    <CoinIcon className="w-4 h-4" />
                  </div>
                </div>
              ) : (
                <span className="px-3 py-1 bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] rounded-xl text-xs font-bold font-display">
                  Max Interior Reached!
                </span>
              )}
            </div>

            <p className="text-xs text-[#7A6B58] leading-relaxed">
              {INTERIOR_PHASES[interiorPhase - 1]?.description}
            </p>

            {nextIntPhase && isCafeConstructed && (
              <div className="pt-2.5 border-t border-[#F5EFE6] flex items-center justify-between gap-3 flex-wrap">
                <div className="text-xs text-[#7A6B58]">
                  {canAffordInt ? (
                    <span className="text-[#285E3B] font-semibold">
                      Ready to expand indoor capacity!
                    </span>
                  ) : (
                    <span>Need {neededInt} more Gold to upgrade.</span>
                  )}
                </div>
                <button
                  onClick={onUpgradeInterior}
                  disabled={!canAffordInt}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold font-display flex items-center gap-1.5 transition-transform active:scale-95 min-h-[40px] ${
                    canAffordInt
                      ? 'bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] border border-[#EFC0CD] shadow-xs'
                      : 'bg-[#FAF4EB] text-[#8F817E] border border-[#EAE0D0] cursor-not-allowed'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    Expand Interior Phase {nextIntPhase.phase} ({nextIntPhase.cost}G)
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Menu & Kitchen Catalog Content */}
      {activeTab === 'menu' && (
        <div className="flex flex-col gap-3.5">
          {/* Daily Special Spotlight Card */}
          <div className="bg-[#FFFDF7] border border-[#F5DE88] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0BD]/80 border border-[#F5DE88] flex items-center justify-center text-2xl shadow-xs">
                ⭐
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-display font-bold text-[#7E570C] bg-[#FFF0BD] px-2.5 py-0.5 rounded-lg">
                    Daily Special
                  </span>
                  <span className="text-xs font-bold font-display text-[#285E3B] bg-[#DDF0E3] px-2.5 py-0.5 rounded-lg">
                    +5 Gold Bonus
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#433835] mt-1">
                  {dailySpecialItem.name}
                </h3>
                <p className="text-xs text-[#7A6B58]">
                  {dailySpecialItem.description} · Served for {dailySpecialItem.price + 5} Gold
                </p>
              </div>
            </div>
            <div className="text-xs font-display text-[#7E570C] bg-[#FAF4EB] px-3.5 py-2 rounded-2xl border border-[#EAE0D0]">
              Click “Feature as Special” on any unlocked recipe below!
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = cat.id === 'all'
                ? CAFE_MENU_ITEMS.length
                : CAFE_MENU_ITEMS.filter((i) => i.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-2xl font-display text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all min-h-[38px] ${
                    isSelected
                      ? 'bg-[#FAF4EB] text-[#433835] border border-[#EAE0D0] shadow-xs'
                      : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB]'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span className="text-[10px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredMenuItems.map((item) => {
              const isUnlocked = interiorPhase >= item.requiredPhase;
              const isDailySpecial = dailySpecialId === item.id;
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-3xl border flex flex-col justify-between gap-3 transition-all ${
                    isDailySpecial
                      ? 'bg-[#FFFDF7] border-[#F5DE88] shadow-sm'
                      : isUnlocked
                      ? 'bg-[#FFFFFF] border-[#EFE4D6] shadow-[0_2px_8px_rgba(101,91,89,0.03)]'
                      : 'bg-[#FAF4EB] border-[#EAE0D0] opacity-65'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className="text-[10px] font-display px-2.5 py-0.5 rounded-lg bg-[#FAF4EB] text-[#655B59] font-bold">
                        {item.tag}
                      </span>
                      <div className="flex items-center gap-1 font-display text-xs font-bold text-[#7E570C]">
                        <span>{item.price}G</span>
                        <CoinIcon className="w-3.5 h-3.5" />
                        {isDailySpecial && (
                          <span className="text-[#285E3B] text-[10px]">(+5)</span>
                        )}
                      </div>
                    </div>

                    <h4 className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#7A6B58] leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#F5EFE6] flex items-center justify-between gap-2">
                    {isUnlocked ? (
                      <>
                        <span className="text-[10px] text-[#285E3B] font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>Ready to Serve</span>
                        </span>
                        {isDailySpecial ? (
                          <span className="px-2.5 py-1 bg-[#FFF0BD] text-[#7E570C] border border-[#F5DE88] font-display text-[10px] font-bold rounded-xl flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            <span>Active Special</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => onSetDailySpecial?.(item.id)}
                            className="px-2.5 py-1 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] font-display text-[10px] font-bold rounded-xl border border-[#EAE0D0] transition-transform active:scale-95 flex items-center gap-1"
                          >
                            <DoodleStar className="w-3 h-3 text-[#F5C75A]" />
                            <span>Feature Special</span>
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="flex items-center gap-1 text-[10px] font-display text-[#7E570C]">
                        <Lock className="w-3 h-3" />
                        <span>Unlocks at Interior Level {item.requiredPhase}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Interior Themes & Surfaces Customizer Content */}
      {activeTab === 'themes' && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)]">
            <h3 className="font-display text-base font-bold text-[#433835]">
              Atmosphere & Aesthetic Styling
            </h3>
            <p className="text-xs text-[#7A6B58] mt-1">
              Customize your café walls, floor material, lighting mood, and aesthetic theme. Changes update live in your 3D interior!
            </p>
          </div>

          {/* Live Wall Paint, Floor Material & Lighting Controls */}
          {onUpdateCafeAppearance && (
            <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-4 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] space-y-4">
              {/* Wall Paint & Trim */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                    Wall Paint & Trim
                  </span>
                  <span className="text-[11px] text-[#8F817E]">
                    {WALL_COLOR_OPTIONS.find((w) => w.id === (cafeAppearance?.wallColorId || 'theme_default'))?.name}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {WALL_COLOR_OPTIONS.map((w) => {
                    const isSelected = (cafeAppearance?.wallColorId || 'theme_default') === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onUpdateCafeAppearance({ wallColorId: w.id })}
                        className={`px-3 py-1.5 rounded-2xl border text-xs font-display font-bold flex items-center gap-2 transition-all active:scale-95 ${
                          isSelected
                            ? 'bg-[#EDF7F0] border-[#5E8C61] text-[#285E3B] shadow-2xs'
                            : 'bg-[#FAF4EB] border-[#EAE0D0] text-[#655B59] hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: `#${w.color.toString(16).padStart(6, '0')}` }}
                        />
                        <span>{w.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Floor Material */}
              <div className="space-y-2 pt-3 border-t border-[#F5EFE6]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                    Floor Material
                  </span>
                  <span className="text-[11px] text-[#8F817E]">
                    {FLOOR_MATERIAL_OPTIONS.find((f) => f.id === (cafeAppearance?.floorMaterialId || 'theme_default'))?.name}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {FLOOR_MATERIAL_OPTIONS.map((f) => {
                    const isSelected = (cafeAppearance?.floorMaterialId || 'theme_default') === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => onUpdateCafeAppearance({ floorMaterialId: f.id })}
                        className={`px-3 py-1.5 rounded-2xl border text-xs font-display font-bold flex items-center gap-2 transition-all active:scale-95 ${
                          isSelected
                            ? 'bg-[#EDF7F0] border-[#5E8C61] text-[#285E3B] shadow-2xs'
                            : 'bg-[#FAF4EB] border-[#EAE0D0] text-[#655B59] hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: `#${f.color.toString(16).padStart(6, '0')}` }}
                        />
                        <span>{f.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lighting Ambiance */}
              <div className="space-y-2 pt-3 border-t border-[#F5EFE6]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                    Lighting Ambiance
                  </span>
                  <span className="text-[11px] text-[#8F817E]">
                    {LIGHTING_AMBIANCE_OPTIONS.find((l) => l.id === (cafeAppearance?.lightingId || 'warm_morning'))?.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LIGHTING_AMBIANCE_OPTIONS.map((l) => {
                    const isSelected = (cafeAppearance?.lightingId || 'warm_morning') === l.id;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => onUpdateCafeAppearance({ lightingId: l.id })}
                        className={`px-3 py-2 rounded-2xl border text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                          isSelected
                            ? 'bg-[#FFF8E6] border-[#DEB447] text-[#7E570C] shadow-2xs'
                            : 'bg-[#FAF4EB] border-[#EAE0D0] text-[#655B59] hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: `#${l.pendantEmissive.toString(16).padStart(6, '0')}` }}
                        />
                        <span className="truncate">{l.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CAFE_THEMES.map((theme) => {
              const isSelected = cafeTheme === theme.id;
              const isUnlocked = interiorPhase >= theme.requiredPhase;

              return (
                <button
                  key={theme.id}
                  onClick={() => isUnlocked && onSelectCafeTheme?.(theme.id)}
                  disabled={!isUnlocked}
                  className={`p-4 rounded-3xl border text-left transition-all flex flex-col justify-between min-h-[110px] ${
                    isSelected
                      ? 'bg-[#FFFFFF] border-[#BEDDC7] shadow-sm'
                      : isUnlocked
                      ? 'bg-[#FAF4EB] border-[#EAE0D0] hover:bg-[#FFFFFF]'
                      : 'bg-[#FAF4EB] border-[#EAE0D0] opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                        {theme.name}
                      </span>
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-xl bg-[#DDF0E3] text-[#285E3B] text-[10px] font-bold">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#7A6B58]">{theme.description}</p>
                  </div>
                  {!isUnlocked && (
                    <span className="text-[10px] text-[#7E570C] font-display mt-2 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Unlocks at Interior Phase {theme.requiredPhase}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
