/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  Sun,
  Hammer,
  Heart,
  MoreHorizontal,
  Package,
  Coffee,
  Settings,
  Users,
  Palette,
  BookOpen,
} from 'lucide-react';
import { CoinIcon } from './PixelSprites';
import { DoodleSprout, DoodleFlower, DoodleStar } from './CuteDoodles';

export type NavigationTab =
  | 'town'
  | 'today'
  | 'build'
  | 'pet'
  | 'cafe'
  | 'collection'
  | 'settings'
  | 'quests'
  | 'customers'
  | 'customizer'
  | 'word_puzzle';

interface NavigationProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  uncompletedQuestsCount: number;
  gold: number;
  townName: string;
  petUnlocked?: boolean;
  petNeedsCare?: boolean;
  cafeUnlocked?: boolean;
  buildUnlocked?: boolean;
}

export function Navigation({
  currentTab,
  onTabChange,
  uncompletedQuestsCount,
  gold,
  townName,
  petUnlocked = false,
  petNeedsCare = false,
  cafeUnlocked = false,
  buildUnlocked = true,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const primaryTabs = [
    {
      id: 'today' as const,
      label: 'Today',
      icon: Sun,
      activeColor: 'bg-[#F7DDE5] text-[#8F3E57] border-[#F2C1CE]',
      badge: uncompletedQuestsCount > 0 ? uncompletedQuestsCount : undefined,
    },
    {
      id: 'town' as const,
      label: 'Town',
      icon: Home,
      activeColor: 'bg-[#DDF0E3] text-[#285E3B] border-[#BEDDC7]',
    },
    ...(buildUnlocked
      ? [
          {
            id: 'build' as const,
            label: 'Build',
            icon: Hammer,
            activeColor: 'bg-[#FFE4D1] text-[#93481E] border-[#F8C6A5]',
          },
        ]
      : []),
    ...(petUnlocked
      ? [
          {
            id: 'pet' as const,
            label: 'Pet',
            icon: Heart,
            activeColor: 'bg-[#E8E0F7] text-[#5A3C8B] border-[#D4C3EF]',
          },
        ]
      : []),
  ];

  return (
    <>
      {/* Desktop / Tablet Header */}
      <header className="hidden md:flex items-center justify-between gap-6 px-6 py-3 bg-[#FFFDF7]/98 border-b border-[#EFE4D6] select-none sticky top-0 z-30 shadow-[0_2px_12px_rgba(101,91,89,0.03)]">
        {/* Left: Brand Logo & Town Name */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-[#285E3B] shadow-xs">
            <DoodleSprout className="w-5 h-5 text-[#3D7D54]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold text-[#433835] tracking-tight">
                Little Steps
              </span>
              <DoodleStar className="w-3.5 h-3.5 text-[#F5C75A]" />
            </div>
            <span className="text-xs text-[#8F817E] -mt-0.5 font-medium">{townName}</span>
          </div>
        </div>

        {/* Center: Simplified Core Tabs */}
        <nav className="flex items-center gap-2 bg-[#FAF4EB] p-1.5 rounded-2xl border border-[#EAE0D0]">
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-display flex items-center gap-2 transition-all duration-150 whitespace-nowrap min-h-[38px] ${
                  isActive
                    ? `${tab.activeColor} border shadow-xs scale-[1.02]`
                    : 'text-[#7A6B58] hover:text-[#433835] hover:bg-[#F2ECE0]/60 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span className="ml-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE]">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Tools & Settings */}
        <div className="flex items-center gap-2">
          {/* Gold Wallet Badge */}
          <div className="flex items-center gap-1.5 bg-[#FFF0BD]/80 border border-[#F5DE88] px-3 py-1.5 rounded-2xl shadow-xs">
            <CoinIcon className="w-4 h-4" />
            <span className="font-display text-xs font-bold text-[#7E570C] tabular-nums">
              {gold}
            </span>
          </div>

          {/* Quick Direct Buttons on Laptop / Desktop */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onTabChange('customizer')}
              className={`p-2 rounded-2xl border transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                currentTab === 'customizer'
                  ? 'bg-[#F7DDE5] text-[#8F3E57] border-[#F2C1CE]'
                  : 'bg-[#FFFDF7] text-[#7A6B58] border-[#EAE0D0] hover:bg-[#FAF4EB]'
              }`}
              title="Dressing Room: Customize your avatar"
            >
              <Palette className="w-4 h-4 text-[#C16281]" />
            </button>

            <button
              onClick={() => onTabChange('collection')}
              className={`p-2 rounded-2xl border transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                currentTab === 'collection'
                  ? 'bg-[#FFE4D1] text-[#93481E] border-[#F8C6A5]'
                  : 'bg-[#FFFDF7] text-[#7A6B58] border-[#EAE0D0] hover:bg-[#FAF4EB]'
              }`}
              title="Bag & Stored Items"
            >
              <Package className="w-4 h-4 text-[#A8795A]" />
            </button>

            <button
              onClick={() => onTabChange('word_puzzle')}
              className={`p-2 rounded-2xl border transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                currentTab === 'word_puzzle'
                  ? 'bg-[#FFF0BD] text-[#7E570C] border-[#F5DE88]'
                  : 'bg-[#FFFDF7] text-[#7A6B58] border-[#EAE0D0] hover:bg-[#FAF4EB]'
              }`}
              title="Daily Word Puzzle: Mindful 5-letter word game"
            >
              <BookOpen className="w-4 h-4 text-[#B58925]" />
            </button>

            <button
              onClick={() => onTabChange('customers')}
              className={`p-2 rounded-2xl border transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                currentTab === 'customers'
                  ? 'bg-[#DDF0E3] text-[#285E3B] border-[#BEDDC7]'
                  : 'bg-[#FFFDF7] text-[#7A6B58] border-[#EAE0D0] hover:bg-[#FAF4EB]'
              }`}
              title="Town Visitors"
            >
              <Users className="w-4 h-4 text-[#4C825F]" />
            </button>

            {cafeUnlocked && (
              <button
                onClick={() => onTabChange('cafe')}
                className={`p-2 rounded-2xl border transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                  currentTab === 'cafe'
                    ? 'bg-[#FFE4D1] text-[#93481E] border-[#F8C6A5]'
                    : 'bg-[#FFFDF7] text-[#7A6B58] border-[#EAE0D0] hover:bg-[#FAF4EB]'
                }`}
                title="Café Management"
              >
                <Coffee className="w-4 h-4 text-[#8F5A3B]" />
              </button>
            )}

            <button
              onClick={() => onTabChange('settings')}
              className={`p-2 rounded-2xl border transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                currentTab === 'settings'
                  ? 'bg-[#FAF4EB] text-[#433835] border-[#D8C7B2]'
                  : 'bg-[#FFFDF7] text-[#7A6B58] border-[#EAE0D0] hover:bg-[#FAF4EB]'
              }`}
              title="Settings & Town Name"
            >
              <Settings className="w-4 h-4 text-[#8C7E7B]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Top Header (Sleek, lightweight 44px sticky bar) */}
      <div className="flex md:hidden items-center justify-between h-11 px-3.5 bg-[#FFFDF7] border-b border-[#EFE4D6] select-none sticky top-0 z-30">
        <div className="flex items-center gap-1.5 min-w-0">
          <DoodleSprout className="w-3.5 h-3.5 text-[#3D7D54] shrink-0" />
          <span className="font-display text-xs sm:text-sm font-bold text-[#433835] truncate">
            {townName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Gold Wallet Badge */}
          <div className="flex items-center gap-1 bg-[#FFF0BD]/90 border border-[#F5DE88] px-2 py-0.5 rounded-xl text-xs font-bold font-display text-[#7E570C] tabular-nums">
            <CoinIcon className="w-3.5 h-3.5" />
            <span>{gold}</span>
          </div>

          {/* More Drawer Trigger */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-1 rounded-xl border border-[#EAE0D0] bg-[#FFFDF7] text-[#655B59] hover:bg-[#FAF4EB] min-h-[36px] min-w-[36px] flex items-center justify-center active:scale-95 transition-transform"
            aria-label="More menus and settings"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile More Bottom Sheet Drawer */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/45 animate-in fade-in duration-200"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#FFFDF7] border-t border-[#EFE4D6] rounded-t-3xl p-4 safe-area-pb shadow-[0_-8px_30px_rgba(101,91,89,0.15)] animate-in slide-in-from-bottom duration-250 select-none">
            {/* Grab handle */}
            <div className="w-10 h-1 bg-[#EAE0D0] rounded-full mx-auto mb-3" />

            <div className="flex items-center justify-between px-1 mb-2">
              <span className="font-display text-xs font-bold text-[#8F817E] uppercase tracking-wider">
                Town Menu & Features
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-display font-medium text-[#8F817E] hover:text-[#433835] px-2 py-1"
              >
                Done
              </button>
            </div>

            <div className="grid grid-cols-1 gap-1 font-display text-xs">
              <button
                onClick={() => {
                  onTabChange('customizer');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-[#FAF4EB] active:bg-[#F2ECE0] text-[#433835] flex items-center justify-between transition-colors min-h-[46px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#F7DDE5] border border-[#F2C1CE] flex items-center justify-center text-[#8F3E57]">
                    <Palette className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-xs">Dressing Room</div>
                    <div className="text-[10px] text-[#8F817E]">Customize character outfit & hair</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  onTabChange('word_puzzle');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-[#FAF4EB] active:bg-[#F2ECE0] text-[#433835] flex items-center justify-between transition-colors min-h-[46px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#FFF0BD] border border-[#F5DE88] flex items-center justify-center text-[#7E570C]">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-xs">Daily Word Puzzle</div>
                    <div className="text-[10px] text-[#8F817E]">Cozy mindful 5-letter word game</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  onTabChange('collection');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-[#FAF4EB] active:bg-[#F2ECE0] text-[#433835] flex items-center justify-between transition-colors min-h-[46px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#FFE4D1] border border-[#F8C6A5] flex items-center justify-center text-[#93481E]">
                    <Package className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-xs">Bag & Stored Items</div>
                    <div className="text-[10px] text-[#8F817E]">Stored furniture & decorations</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  onTabChange('customers');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-[#FAF4EB] active:bg-[#F2ECE0] text-[#433835] flex items-center justify-between transition-colors min-h-[46px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-[#285E3B]">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-xs">Town Visitors</div>
                    <div className="text-[10px] text-[#8F817E]">Meet visiting villagers & requests</div>
                  </div>
                </div>
              </button>

              {cafeUnlocked && (
                <button
                  onClick={() => {
                    onTabChange('cafe');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-[#FAF4EB] active:bg-[#F2ECE0] text-[#433835] flex items-center justify-between transition-colors min-h-[46px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#FFE4D1] border border-[#F8C6A5] flex items-center justify-center text-[#93481E]">
                      <Coffee className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-xs">Café Management</div>
                      <div className="text-[10px] text-[#8F817E]">Menu, orders, and café themes</div>
                    </div>
                  </div>
                </button>
              )}

              <button
                onClick={() => {
                  onTabChange('settings');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-[#FAF4EB] active:bg-[#F2ECE0] text-[#433835] flex items-center justify-between transition-colors min-h-[46px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF4EB] border border-[#EAE0D0] flex items-center justify-center text-[#655B59]">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-xs">Settings & Save Data</div>
                    <div className="text-[10px] text-[#8F817E]">Sound, motion, and town name</div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Mobile Bottom Navigation Bar (Ergonomic primary tabs) */}
      <nav className="flex md:hidden items-center justify-around bg-[#FFFDF7] border-t border-[#EFE4D6] h-14 safe-area-pb shadow-[0_-2px_12px_rgba(101,91,89,0.04)] fixed bottom-0 left-0 right-0 z-40 select-none">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center justify-center h-full flex-1 min-h-[44px] transition-all duration-150 active:scale-95 ${
                isActive
                  ? 'text-[#433835]'
                  : 'text-[#8F817E] hover:text-[#433835]'
              }`}
            >
              <div className="relative">
                <div
                  className={`p-1 rounded-xl transition-all ${
                    isActive ? `${tab.activeColor} shadow-2xs` : 'bg-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                </div>
                {tab.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE] leading-none">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-display mt-0.5 ${isActive ? 'font-bold text-[#433835]' : 'font-medium text-[#8F817E]'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
