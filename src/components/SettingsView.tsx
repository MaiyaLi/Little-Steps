/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GameSettings, Achievement, TownEnvironmentType } from '../types/game';
import { ACHIEVEMENTS_LIST } from '../data/achievementsCatalog';
import {
  Volume2,
  VolumeX,
  Music,
  Wind,
  Eye,
  RotateCcw,
  HardDrive,
  Info,
  Trophy,
  Check,
  AlertTriangle,
  Palette,
  Sparkles,
  Sun,
  Trees,
  Waves,
  Mountain,
} from 'lucide-react';
import { DoodleStar, DoodleFlower } from './CuteDoodles';
import { updateAudioSettings } from '../utils/audio';
import { GraphicsQualityPreset, normalizeGraphicsQuality } from '../utils/graphicsQuality';

interface SettingsViewProps {
  settings: GameSettings;
  townName: string;
  townEnvironment?: TownEnvironmentType;
  lastSavedAt: string;
  achievements: Record<string, { unlocked: boolean; unlockedAt?: string }>;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onRenameTown: (name: string) => void;
  onChangeEnvironment?: (env: TownEnvironmentType) => void;
  onResetProgress: () => void;
  onOpenCustomizer?: () => void;
  onReplayTutorial?: () => void;
}

const TOWN_MAPS: Array<{
  type: TownEnvironmentType;
  title: string;
  tagline: string;
  icon: React.ReactNode;
  activeBg: string;
}> = [
  {
    type: 'meadow',
    title: 'Meadow Valley',
    tagline: 'Wildflowers & sunny pastures',
    icon: <Sun className="w-4 h-4 text-[#3D7847]" />,
    activeBg: 'bg-[#EBF7EE] border-[#8EC99F] text-[#245A38]',
  },
  {
    type: 'forest',
    title: 'Forest Haven',
    tagline: 'Pine groves & mossy trails',
    icon: <Trees className="w-4 h-4 text-[#245C3A]" />,
    activeBg: 'bg-[#E1F0E5] border-[#7DB38C] text-[#1D4A2F]',
  },
  {
    type: 'lake',
    title: 'Lakeside Retreat',
    tagline: 'Sparkling water, pier & palms',
    icon: <Waves className="w-4 h-4 text-[#2B6D88]" />,
    activeBg: 'bg-[#E5F5FA] border-[#7FC2D9] text-[#205A72]',
  },
  {
    type: 'mountain',
    title: 'Mountain Village',
    tagline: 'Snow-capped peaks & spruce',
    icon: <Mountain className="w-4 h-4 text-[#4E4D7A]" />,
    activeBg: 'bg-[#ECECF8] border-[#9B99D1] text-[#3E3C6E]',
  },
];

export function SettingsView({
  settings,
  townName,
  townEnvironment = 'meadow',
  lastSavedAt,
  achievements,
  onUpdateSettings,
  onRenameTown,
  onChangeEnvironment,
  onResetProgress,
  onOpenCustomizer,
  onReplayTutorial,
}: SettingsViewProps) {
  const [editingName, setEditingName] = useState(townName);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingName.trim()) {
      onRenameTown(editingName.trim());
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    }
  };

  const unlockedCount = Object.values(achievements).filter((a) => a.unlocked).length;

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto p-2 sm:p-4 gap-3 sm:gap-4 select-none touch-pan-y">
      {/* Settings Header */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)]">
        <div className="flex items-center gap-2">
          <h2 className="text-sm sm:text-lg font-bold font-display text-[#433835]">
            Game Settings & Milestones
          </h2>
          <DoodleFlower className="w-4 h-4 text-[#F7AEC3]" />
        </div>
        <p className="text-xs text-[#7A6B58] mt-0.5 sm:mt-1">
          Customize your experience, manage audio, view milestones, and inspect your local save data.
        </p>
      </div>

      {/* Town Name Setting */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)]">
        <h3 className="font-display text-xs font-bold text-[#433835] uppercase tracking-wider mb-2">
          Town Signpost Name
        </h3>
        <form onSubmit={handleSaveName} className="flex items-center gap-2 max-w-md">
          <input
            type="text"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
            maxLength={24}
            className="flex-1 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-display font-semibold text-[#433835] focus:outline-none focus:ring-2 focus:ring-[#DDF0E3] min-h-[44px]"
            placeholder="Name your town..."
          />
          <button
            type="submit"
            className="px-4 sm:px-5 py-2 sm:py-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] text-xs font-bold font-display rounded-2xl shadow-xs transition-all active:scale-95 min-h-[44px]"
          >
            {savedSuccess ? 'Saved!' : 'Update'}
          </button>
        </form>
      </div>

      {/* Town Map & Environment Switcher */}
      {onChangeEnvironment && (
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)]">
          <h3 className="font-display text-xs font-bold text-[#433835] uppercase tracking-wider mb-1">
            Town Map & Scenery
          </h3>
          <p className="text-xs text-[#7A6B58] mb-3">
            Switch your town&apos;s surrounding landscape anytime — your buildings and placed items stay right where they are.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TOWN_MAPS.map((m) => {
              const isSelected = townEnvironment === m.type;
              return (
                <button
                  key={m.type}
                  type="button"
                  onClick={() => onChangeEnvironment(m.type)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all active:scale-[0.98] ${
                    isSelected
                      ? `${m.activeBg} shadow-xs`
                      : 'bg-[#FAF4EB] border-[#EAE0D0] text-[#433835] hover:bg-[#F5ECDF]'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-white/80 border border-black/5 flex items-center justify-center shrink-0">
                    {m.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold font-display flex items-center gap-1.5">
                      <span>{m.title}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </div>
                    <div className="text-[11px] opacity-80 truncate">{m.tagline}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Character Style & Dressing Room */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#C16281]" />
            <h3 className="font-display text-xs font-bold text-[#433835] uppercase tracking-wider">
              Character Style & Dressing Room
            </h3>
          </div>
          <p className="text-xs text-[#7A6B58] mt-0.5 sm:mt-1">
            Personalize your hair, face, outfits, accessories, and shoes in the 3D dressing studio.
          </p>
        </div>

        {onOpenCustomizer && (
          <button
            onClick={onOpenCustomizer}
            className="px-4 sm:px-5 py-2.5 bg-[#F7DDE5] hover:bg-[#F2C1CE] text-[#8F3E57] border border-[#F2C1CE] text-xs font-bold font-display rounded-2xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-2 min-h-[44px] shrink-0"
          >
            <Palette className="w-4 h-4" />
            <span>Open Dressing Room</span>
          </button>
        )}
      </div>

      {/* Town Guide & Tutorial Replay */}
      {onReplayTutorial && (
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2">
              <DoodleStar className="w-4 h-4 text-[#F5C75A]" />
              <h3 className="font-display text-xs font-bold text-[#433835] uppercase tracking-wider">
                Town Guide & Controls
              </h3>
            </div>
            <p className="text-xs text-[#7A6B58] mt-0.5 sm:mt-1">
              Review character movement, camera controls, decorating tips, and habits guide.
            </p>
          </div>

          <button
            onClick={onReplayTutorial}
            className="px-4 sm:px-5 py-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] text-xs font-bold font-display rounded-2xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-2 min-h-[44px] shrink-0"
          >
            <span>Replay Guide</span>
          </button>
        </div>
      )}

      {/* Audio & Atmosphere Controls */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col gap-3">
        <h3 className="font-display text-xs font-bold text-[#433835] uppercase tracking-wider">
          Relaxing Audio & Atmosphere
        </h3>

        {/* 1. Background Music Setting */}
        <div className="flex flex-col p-3 sm:p-3.5 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFFFFF] border border-[#EAE0D0] flex items-center justify-center text-[#7A6B58] shrink-0">
                <Music className="w-4 h-4 text-[#8F3E57]" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold font-display text-[#433835] block truncate">
                  Peaceful Background Music
                </span>
                <span className="text-[11px] text-[#8F817E] block truncate sm:text-clip">
                  Gentle town & cozy café soundtracks
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                const nextVal = !(settings.musicEnabled ?? true);
                onUpdateSettings({ musicEnabled: nextVal });
                updateAudioSettings({ musicEnabled: nextVal });
              }}
              className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors shrink-0 ${
                (settings.musicEnabled ?? true) ? 'bg-[#7EBA94]' : 'bg-[#DCD0C0]'
              }`}
              aria-label="Toggle Background Music"
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform ${
                  (settings.musicEnabled ?? true) ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {(settings.musicEnabled ?? true) && (
            <div className="flex items-center gap-3 pt-1 border-t border-[#EFE4D6]">
              <span className="text-[11px] font-semibold text-[#7A6B58] w-14 shrink-0">
                Volume: {Math.round((settings.musicVolume ?? 0.35) * 100)}%
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.musicVolume ?? 0.35}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  onUpdateSettings({ musicVolume: val });
                  updateAudioSettings({ musicVolume: val });
                }}
                className="flex-1 accent-[#7EBA94] h-2 bg-[#E5DACE] rounded-lg cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* 2. Cozy Sound Effects Setting */}
        <div className="flex flex-col p-3 sm:p-3.5 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFFFFF] border border-[#EAE0D0] flex items-center justify-center text-[#7A6B58] shrink-0">
                {settings.soundEnabled ? <Volume2 className="w-4 h-4 text-[#3D7D54]" /> : <VolumeX className="w-4 h-4 text-[#A89F91]" />}
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold font-display text-[#433835] block truncate">
                  Cozy Sound Effects
                </span>
                <span className="text-[11px] text-[#8F817E] block truncate sm:text-clip">
                  Chimes for rewards, clicks, and pet affection
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                const nextVal = !settings.soundEnabled;
                onUpdateSettings({ soundEnabled: nextVal });
                updateAudioSettings({ soundEnabled: nextVal });
              }}
              className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors shrink-0 ${
                settings.soundEnabled ? 'bg-[#7EBA94]' : 'bg-[#DCD0C0]'
              }`}
              aria-label="Toggle Cozy Sound Effects"
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform ${
                  settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {settings.soundEnabled && (
            <div className="flex items-center gap-3 pt-1 border-t border-[#EFE4D6]">
              <span className="text-[11px] font-semibold text-[#7A6B58] w-14 shrink-0">
                Volume: {Math.round((settings.sfxVolume ?? 0.6) * 100)}%
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.sfxVolume ?? 0.6}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  onUpdateSettings({ sfxVolume: val });
                  updateAudioSettings({ sfxVolume: val });
                }}
                className="flex-1 accent-[#7EBA94] h-2 bg-[#E5DACE] rounded-lg cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* 3. Ambient Nature Setting (Wind & Birdsong) */}
        <div className="flex items-center justify-between p-3 sm:p-3.5 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFFFFF] border border-[#EAE0D0] flex items-center justify-center text-[#7A6B58] shrink-0">
              <Wind className="w-4 h-4 text-[#4A7C99]" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold font-display text-[#433835] block truncate">
                Ambient Nature Sounds
              </span>
              <span className="text-[11px] text-[#8F817E] block truncate sm:text-clip">
                Subtle outdoor breeze and quiet birdsong
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              const nextVal = !(settings.ambientEnabled ?? true);
              onUpdateSettings({ ambientEnabled: nextVal });
              updateAudioSettings({ ambientEnabled: nextVal });
            }}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors shrink-0 ${
              (settings.ambientEnabled ?? true) ? 'bg-[#7EBA94]' : 'bg-[#DCD0C0]'
            }`}
            aria-label="Toggle Ambient Nature Sounds"
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform ${
                (settings.ambientEnabled ?? true) ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* 4. Reduced Motion Setting */}
        <div className="flex items-center justify-between p-3 sm:p-3.5 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFFFFF] border border-[#EAE0D0] flex items-center justify-center text-[#7A6B58] shrink-0">
              <Eye className="w-4 h-4 text-[#7A6B58]" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold font-display text-[#433835] block truncate">
                Reduced Motion
              </span>
              <span className="text-[11px] text-[#8F817E] block truncate sm:text-clip">
                Disables bouncy animations for calm comfort
              </span>
            </div>
          </div>
          <button
            onClick={() => onUpdateSettings({ reducedMotion: !settings.reducedMotion })}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors shrink-0 ${
              settings.reducedMotion ? 'bg-[#7EBA94]' : 'bg-[#DCD0C0]'
            }`}
            aria-label="Toggle Reduced Motion"
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform ${
                settings.reducedMotion ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* 5. 3D Graphics & Performance Preset */}
        <div className="flex flex-col p-3 sm:p-3.5 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFFFFF] border border-[#EAE0D0] flex items-center justify-center text-[#7A6B58] shrink-0">
              <Sparkles className="w-4 h-4 text-[#3D7D54]" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold font-display text-[#433835] block truncate">
                3D Graphics Quality
              </span>
              <span className="text-[11px] text-[#8F817E] block truncate sm:text-clip">
                Balance visual richness and smooth mobile frame rates
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(
              [
                {
                  id: 'performance' as GraphicsQualityPreset,
                  label: 'Performance',
                  hint: 'Fastest & Coolest',
                },
                {
                  id: 'balanced' as GraphicsQualityPreset,
                  label: 'Balanced',
                  hint: 'Mobile Friendly',
                },
                {
                  id: 'high' as GraphicsQualityPreset,
                  label: 'High',
                  hint: 'Full Detail',
                },
              ]
            ).map((opt) => {
              const currentPreset = normalizeGraphicsQuality(settings.graphicsQuality);
              const isSelected = currentPreset === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateSettings({ graphicsQuality: opt.id })}
                  className={`px-2.5 py-2 rounded-xl border text-left transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-[#DDF0E3] border-[#7EBA94] text-[#285E3B] shadow-xs'
                      : 'bg-[#FFFFFF] border-[#EAE0D0] text-[#655B59] hover:bg-[#F5EFE6]'
                  }`}
                >
                  <div className="text-xs font-bold font-display leading-tight">{opt.label}</div>
                  <div className="text-[10px] opacity-80 leading-tight mt-0.5">{opt.hint}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Town Milestones & Achievements */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)]">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#F5C75A]" />
            <h3 className="font-display text-xs font-bold text-[#433835] uppercase tracking-wider">
              Town Milestones ({unlockedCount}/{ACHIEVEMENTS_LIST.length})
            </h3>
          </div>
          <span className="text-xs text-[#8F817E] font-display">Never expires</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACHIEVEMENTS_LIST.map((ach) => {
            const isUnlocked = achievements[ach.id]?.unlocked;

            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-colors ${
                  isUnlocked
                    ? 'bg-[#FAFDFB] border-[#BEDDC7]'
                    : 'bg-[#FAF4EB] border-[#EAE0D0] opacity-65'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isUnlocked ? 'bg-[#DDF0E3] text-[#285E3B]' : 'bg-[#EAE0D0] text-[#8F817E]'
                  }`}
                >
                  {isUnlocked ? <Check className="w-4 h-4" /> : <DoodleStar className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-[#433835] font-display truncate">
                    {ach.title}
                  </h4>
                  <p className="text-[11px] text-[#7A6B58] leading-tight mt-0.5">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Storage Information */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#433835] font-display uppercase tracking-wider">
          <HardDrive className="w-4 h-4 text-[#3D7D54]" />
          <span>Save Data & Privacy</span>
        </div>

        <div className="bg-[#FAF4EB] border border-[#EAE0D0] p-4 rounded-2xl text-xs text-[#7A6B58] flex flex-col gap-1.5 leading-relaxed">
          <div className="flex items-center gap-1.5 font-semibold text-[#433835]">
            <Info className="w-3.5 h-3.5 text-[#3D7D54]" />
            <span>Saved securely in your browser's localStorage</span>
          </div>
          <p>
            Your town, coins, building construction, and decorations are saved automatically after every action. Because progress is stored locally in this browser on this device, it does not automatically synchronize to other devices.
          </p>
          <div className="text-[11px] text-[#8F817E] mt-1 font-mono">
            Last saved: {lastSavedAt ? new Date(lastSavedAt).toLocaleTimeString() : 'Just now'}
          </div>
        </div>

        {/* Reset Progress Section */}
        <div className="pt-2 border-t border-[#F5EFE6] flex items-center justify-between">
          <div className="text-xs text-[#8F817E]">
            Want a fresh start? Resetting will create a clean town.
          </div>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-3.5 py-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#8F3E57] border border-[#F2C1CE] text-xs font-bold font-display rounded-2xl flex items-center gap-1.5 transition-all active:scale-95 min-h-[38px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Game</span>
          </button>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/45">
          <div className="relative w-full max-w-sm bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl shadow-[0_12px_40px_rgba(101,91,89,0.15)] p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[#8F3E57]">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="text-sm font-bold font-display">Reset Town Progress?</h3>
            </div>

            <p className="text-xs text-[#7A6B58] leading-relaxed">
              This will reset coins, daily quest progress, purchased decorations, town customizations, and café construction.
            </p>

            <div className="bg-[#FFF4EC] border border-[#FCE0CE] p-3 rounded-2xl text-[11px] text-[#94491D]">
              This action cannot be undone. Are you sure you want to begin again with a brand new town?
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] rounded-2xl text-xs font-bold font-display min-h-[38px]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowResetConfirm(false);
                  onResetProgress();
                }}
                className="px-4 py-2 bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] border border-[#EFC0CD] rounded-2xl text-xs font-bold font-display shadow-xs min-h-[38px]"
              >
                Yes, Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
