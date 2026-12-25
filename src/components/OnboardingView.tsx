/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  CharacterCustomization,
  TownEnvironmentType,
} from '../types/game';
import { CharacterCustomizer } from './CharacterCustomizer';
import { createDefaultCharacterCustomization } from '../utils/storage';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Dice5,
  Check,
  Compass,
  Smile,
  Trees,
  Waves,
  Mountain,
  Sun,
  Palette,
} from 'lucide-react';
import { DoodleStar, DoodleFlower, DoodleSun } from './CuteDoodles';

interface OnboardingViewProps {
  onComplete: (data: {
    townName: string;
    customization: CharacterCustomization;
    environment: TownEnvironmentType;
  }) => void;
}

const TOWN_NAME_SUGGESTIONS = [
  'Little Meadow',
  'Sunnybrook',
  'Honeywood',
  'Clover Creek',
  'Willow Glen',
  'Maple Valley',
  'Dewdrop Haven',
  'Bramble Bay',
];

interface EnvironmentOption {
  type: TownEnvironmentType;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  accentBg: string;
  borderColor: string;
  textColor: string;
}

const ENVIRONMENTS: EnvironmentOption[] = [
  {
    type: 'meadow',
    title: 'Meadow Valley',
    tagline: 'Lush pastures & wildflowers',
    description: 'Soft rolling greens, blooming clover, and a fresh morning breeze.',
    icon: <Sun className="w-5 h-5 text-[#3D7847]" />,
    accentBg: 'bg-[#EBF7EE]',
    borderColor: 'border-[#BEDDC7]',
    textColor: 'text-[#2D6643]',
  },
  {
    type: 'forest',
    title: 'Forest Haven',
    tagline: 'Whispering pines & mossy trails',
    description: 'Tranquil shade, tall emerald conifer groves, and peaceful birdsong.',
    icon: <Trees className="w-5 h-5 text-[#245C3A]" />,
    accentBg: 'bg-[#E3F2E7]',
    borderColor: 'border-[#B4D6BE]',
    textColor: 'text-[#1D4A2F]',
  },
  {
    type: 'lake',
    title: 'Lakeside Retreat',
    tagline: 'Sparkling water & sandy shores',
    description: 'Gentle water ripples, breezy reeds, and relaxing lakeside serenity.',
    icon: <Waves className="w-5 h-5 text-[#2B6D88]" />,
    accentBg: 'bg-[#E8F6FA]',
    borderColor: 'border-[#BDE2EE]',
    textColor: 'text-[#205A72]',
  },
  {
    type: 'mountain',
    title: 'Mountain Village',
    tagline: 'Crisp alpine air & highland flora',
    description: 'Cool mountain breezes, panoramic horizons, and resilient wild flora.',
    icon: <Mountain className="w-5 h-5 text-[#4E4D7A]" />,
    accentBg: 'bg-[#EFEFF8]',
    borderColor: 'border-[#C8C8E6]',
    textColor: 'text-[#3E3C6E]',
  },
];

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [townName, setTownName] = useState('Little Meadow');
  const [environment, setEnvironment] = useState<TownEnvironmentType>('meadow');
  const [customization, setCustomization] = useState<CharacterCustomization>(() =>
    createDefaultCharacterCustomization()
  );
  const [showFullCustomizer, setShowFullCustomizer] = useState(false);

  const handleRandomizeName = () => {
    const random =
      TOWN_NAME_SUGGESTIONS[Math.floor(Math.random() * TOWN_NAME_SUGGESTIONS.length)];
    setTownName(random);
  };

  const handleFinish = () => {
    onComplete({
      townName: townName.trim() || 'Little Meadow',
      customization,
      environment,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#FAF7F0] flex flex-col justify-between overflow-y-auto p-4 sm:p-6 select-none">
      {/* Top Header / Progress Indicator */}
      <div className="max-w-md w-full mx-auto pt-2 pb-4">
        <div className="flex items-center justify-between mb-2 text-xs font-display font-bold text-[#8F817E]">
          <span className="flex items-center gap-1.5 text-[#588B69]">
            <DoodleSun className="w-4 h-4 text-[#F5C75A]" />
            <span>Little Steps Journey</span>
          </span>
          <span>Step {step} of 5</span>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-[#7EBA94]' : 'bg-[#EAE0D0]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Step Content */}
      <div className="max-w-md w-full mx-auto my-auto py-4">
        {/* STEP 1: WELCOME */}
        {step === 1 && (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(101,91,89,0.06)] space-y-4 text-center">
            <div className="w-16 h-16 rounded-3xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-3xl mx-auto shadow-xs">
              🌱
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-center gap-1.5">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-[#433835]">
                  Welcome to Little Steps
                </h1>
                <DoodleStar className="w-4 h-4 text-[#F5C75A]" />
              </div>
              <p className="text-xs sm:text-sm text-[#7A6B58] leading-relaxed">
                A peaceful sanctuary where gentle real-life habits turn into a thriving 3D town.
              </p>
            </div>

            <div className="bg-[#FAF6EE] border border-[#EAE0D0] rounded-2xl p-4 text-left space-y-2.5 text-xs text-[#6B5A49]">
              <div className="flex items-start gap-2.5">
                <span className="text-base">☕</span>
                <p>
                  <strong>No pressure, no timers:</strong> Take small, manageable steps in real life at your own comfort.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">🏡</span>
                <p>
                  <strong>Grow your world:</strong> Each step earns Gold to place 3D furniture, build a café, and care for companions.
                </p>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3 bg-[#5E8C61] hover:bg-[#4E7651] active:bg-[#3F6342] text-white font-display text-sm font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 min-h-[46px]"
            >
              <span>Begin Your Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: NAME YOUR TOWN */}
        {step === 2 && (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(101,91,89,0.06)] space-y-4">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-[#FFE4D1] border border-[#F8C6A5] flex items-center justify-center text-2xl mx-auto mb-2">
                🏡
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#433835]">
                Name Your Sanctuary
              </h2>
              <p className="text-xs text-[#7A6B58]">
                What would you like to call your peaceful town?
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={townName}
                  onChange={(e) => setTownName(e.target.value)}
                  maxLength={24}
                  placeholder="e.g. Little Meadow"
                  className="flex-1 px-4 py-2.5 bg-[#FAF8F5] border border-[#EAE0D0] rounded-2xl font-display text-sm font-bold text-[#433835] focus:outline-none focus:ring-2 focus:ring-[#7EBA94]"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={handleRandomizeName}
                  className="p-2.5 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#7A6B58] hover:text-[#433835] transition-colors"
                  title="Randomize name"
                >
                  <Dice5 className="w-5 h-5" />
                </button>
              </div>

              {/* Quick suggestions pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {TOWN_NAME_SUGGESTIONS.slice(0, 4).map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setTownName(name)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-display font-medium transition-all ${
                      townName === name
                        ? 'bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7]'
                        : 'bg-[#FAF6EE] text-[#7A6B58] hover:bg-[#F2ECE0] border border-[#EAE0D0]'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-2xl bg-[#FAF4EB] text-[#7A6B58] text-xs font-display font-bold hover:bg-[#F2ECE0]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!townName.trim()}
                className="flex-1 py-3 bg-[#5E8C61] hover:bg-[#4E7651] disabled:opacity-50 text-white font-display text-sm font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CUSTOMIZE CHARACTER */}
        {step === 3 && (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(101,91,89,0.06)] space-y-4">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-[#EDE4F9] border border-[#E6DAF9] flex items-center justify-center text-2xl mx-auto mb-2">
                🎨
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#433835]">
                Meet Your Villager
              </h2>
              <p className="text-xs text-[#7A6B58]">
                Personalize your style, hairstyle, and expression. You can change this anytime!
              </p>
            </div>

            {/* Character Summary Preview Box */}
            <div className="bg-[#FAF6EE] border border-[#EAE0D0] rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FFFDF7] border border-[#D9CDBB] flex items-center justify-center text-2xl shadow-xs">
                  🧑‍🌾
                </div>
                <div>
                  <span className="font-display text-xs font-bold text-[#433835] block">
                    {customization.hairStyle.replace('_', ' ')} · {customization.expression.replace('_', ' ')}
                  </span>
                  <span className="text-[11px] text-[#7A6B58]">
                    {customization.outfitConfig === 'one_piece'
                      ? `${customization.dressStyle?.replace('_', ' ')} (Dress)`
                      : `${customization.topStyle?.replace('_', ' ')} & ${customization.bottomStyle?.replace('_', ' ')}`}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowFullCustomizer(true)}
                className="px-3 py-1.5 rounded-xl bg-[#FFFDF7] hover:bg-[#FAF4EB] border border-[#D9CDBB] font-display text-xs font-bold text-[#433835] flex items-center gap-1.5 shadow-xs transition-transform active:scale-95"
              >
                <Palette className="w-3.5 h-3.5 text-[#588B69]" />
                <span>Style</span>
              </button>
            </div>

            <p className="text-[11px] text-[#8F817E] text-center">
              Tap <strong>Style</strong> to adjust hair, skin tone, glasses, shoes, and outfits with full 3D rotation.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-3 rounded-2xl bg-[#FAF4EB] text-[#7A6B58] text-xs font-display font-bold hover:bg-[#F2ECE0]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 py-3 bg-[#5E8C61] hover:bg-[#4E7651] text-white font-display text-sm font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <span>Choose Sanctuary</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: CHOOSE SANCTUARY ENVIRONMENT */}
        {step === 4 && (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 sm:p-7 shadow-[0_4px_24px_rgba(101,91,89,0.06)] space-y-4">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-2xl mx-auto mb-2">
                🌄
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#433835]">
                Choose Sanctuary Location
              </h2>
              <p className="text-xs text-[#7A6B58]">
                Select the natural landscape and climate for {townName}.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {ENVIRONMENTS.map((env) => {
                const isSelected = environment === env.type;
                return (
                  <button
                    key={env.type}
                    type="button"
                    onClick={() => setEnvironment(env.type)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      isSelected
                        ? `${env.accentBg} ${env.borderColor} ring-2 ring-[#7EBA94] shadow-xs`
                        : 'bg-[#FFFDF7] border-[#EAE0D0] hover:bg-[#FAF6EE]'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-white border border-black/10 shrink-0">
                      {env.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                          {env.title}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-[#5E8C61] text-white flex items-center justify-center text-[10px]">
                            ✓
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-medium text-[#7A6B58]">{env.tagline}</p>
                      <p className="text-[10px] text-[#8F817E] mt-0.5">{env.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-3 rounded-2xl bg-[#FAF4EB] text-[#7A6B58] text-xs font-display font-bold hover:bg-[#F2ECE0]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="flex-1 py-3 bg-[#5E8C61] hover:bg-[#4E7651] text-white font-display text-sm font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <span>Review & Start</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: READY TO BEGIN */}
        {step === 5 && (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(101,91,89,0.06)] space-y-4 text-center">
            <div className="w-16 h-16 rounded-3xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-3xl mx-auto shadow-xs">
              ✨
            </div>

            <div className="space-y-1">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#433835]">
                Your Sanctuary is Ready
              </h2>
              <p className="text-xs text-[#7A6B58]">
                Everything is set for your first peaceful steps.
              </p>
            </div>

            {/* Summary Card */}
            <div className="bg-[#FAF6EE] border border-[#EAE0D0] rounded-2xl p-4 text-left space-y-2 text-xs text-[#6B5A49]">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#EAE0D0]">
                <span className="text-[#8F817E]">Town Name</span>
                <span className="font-display font-bold text-[#433835]">{townName}</span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-[#EAE0D0]">
                <span className="text-[#8F817E]">Environment</span>
                <span className="font-display font-bold text-[#433835]">
                  {ENVIRONMENTS.find((e) => e.type === environment)?.title}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8F817E]">Pace</span>
                <span className="font-display font-bold text-[#2D6643]">Unhurried & Calm</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="px-4 py-3 rounded-2xl bg-[#FAF4EB] text-[#7A6B58] text-xs font-display font-bold hover:bg-[#F2ECE0]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="flex-1 py-3 bg-[#5E8C61] hover:bg-[#4E7651] active:bg-[#3F6342] text-white font-display text-sm font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <span>Enter {townName} ✨</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Embedded Full Dressing Room Modal if user tapped Style */}
      {showFullCustomizer && (
        <CharacterCustomizer
          initialCustomization={customization}
          onSave={(updated) => {
            setCustomization(updated);
            setShowFullCustomizer(false);
          }}
          onClose={() => setShowFullCustomizer(false)}
        />
      )}
    </div>
  );
}
