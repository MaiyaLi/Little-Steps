/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Footprints,
  Hammer,
  Heart,
  ArrowRight,
  X,
  Sparkles,
  Coffee,
  Users,
  Palette,
  Compass,
} from 'lucide-react';
import { DoodleStar } from './CuteDoodles';

export type FeatureIntroId = 'build' | 'pet' | 'visitors' | 'customizer' | 'cafe_build';

interface TutorialOverlayProps {
  onDismiss: () => void;
  onNavigateTab?: (tab: string) => void;
  featureIntro?: FeatureIntroId | null;
}

interface TutorialStep {
  title: string;
  badge: string;
  description: string;
  tip: string;
  icon: React.ReactNode;
  iconBg: string;
  iconBorder: string;
}

const WELCOME_STEPS: TutorialStep[] = [
  {
    title: 'A Little Break, Zero Pressure',
    badge: 'Welcome to Little Steps',
    description:
      'This isn’t a chore or another habit tracker you have to keep up with. There are no timers, no streaks, and no penalties if you don’t open it for days.',
    tip: 'Just drop by whenever you’re bored—walk around with the joystick (or WASD), or tap Today for a tiny feel-good step.',
    icon: <Footprints className="w-6 h-6 text-[#2D6643]" />,
    iconBg: 'bg-[#DDF0E3]',
    iconBorder: 'border-[#BEDDC7]',
  },
  {
    title: 'Everything Unfolds at Your Pace',
    badge: 'Nothing to Memorize',
    description:
      'Extra menus stay tucked away for now so nothing feels crowded. As you play whenever you feel like it, new things—like decorating, pets, and a café—will gently appear.',
    tip: 'You can always replay this welcome note anytime in Settings.',
    icon: <Compass className="w-6 h-6 text-[#2C5E7A]" />,
    iconBg: 'bg-[#E3EFF7]',
    iconBorder: 'border-[#BCD4E6]',
  },
];

const FEATURE_INTROS: Record<
  FeatureIntroId,
  TutorialStep & { actionLabel: string; targetTab: string }
> = {
  build: {
    title: 'Workshop Build Menu Unlocked',
    badge: 'New Feature · Whenever You Feel Like It',
    description:
      'You’ve earned enough Gold to browse trees, benches, flowers, and cozy paths in the Build tab. Leave your meadow wild or decorate a corner—totally up to you!',
    tip: 'Tap "Place in Town" on any item to drop it onto your meadow grid.',
    icon: <Hammer className="w-6 h-6 text-[#94491D]" />,
    iconBg: 'bg-[#FFE4D1]',
    iconBorder: 'border-[#F8C6A5]',
    actionLabel: 'Browse Build Tab',
    targetTab: 'build',
  },
  pet: {
    title: 'A Cozy Pet Friend Awaits',
    badge: 'New Feature · No Care Pressure',
    description:
      'A few friendly companions wandered near your village! Whenever you’re in the mood, you can adopt one for free in the Pet tab.',
    tip: 'Pets never get sick or run away if you’re away—they’re just happy to see you.',
    icon: <Heart className="w-6 h-6 text-[#8F3E57]" />,
    iconBg: 'bg-[#F7DDE5]',
    iconBorder: 'border-[#EFC0CD]',
    actionLabel: 'Meet the Pets',
    targetTab: 'pet',
  },
  visitors: {
    title: 'Friendly Town Neighbors',
    badge: 'New Feature · Casual Chats',
    description:
      'Neighbors like Theo and Sam now stroll through your meadow. Chat with them when you feel like a little story, or simply wave as you walk by.',
    tip: 'Walk near a villager in Town or open Visitors from the menu.',
    icon: <Users className="w-6 h-6 text-[#2C5E7A]" />,
    iconBg: 'bg-[#E3EFF7]',
    iconBorder: 'border-[#BCD4E6]',
    actionLabel: 'See Visitors',
    targetTab: 'customers',
  },
  customizer: {
    title: 'Dressing Room Unlocked',
    badge: 'New Feature · Style Studio',
    description:
      'Feel like switching up your outfit, hairstyle, or accessories? Your Dressing Room is now open whenever you want a fresh look.',
    tip: 'Open Dressing Room anytime from the More menu.',
    icon: <Palette className="w-6 h-6 text-[#5A3C8B]" />,
    iconBg: 'bg-[#E8E0F7]',
    iconBorder: 'border-[#D4C3EF]',
    actionLabel: 'Open Dressing Room',
    targetTab: 'customizer',
  },
  cafe_build: {
    title: 'Café Blueprint Ready',
    badge: 'New Feature · Side Project',
    description:
      'Your town’s café plot is ready whenever you want a fun little building project—construct it piece by piece at your own pace.',
    tip: 'No deadlines—build a phase only when you have spare Gold and feel like it.',
    icon: <Coffee className="w-6 h-6 text-[#94491D]" />,
    iconBg: 'bg-[#FFE4D1]',
    iconBorder: 'border-[#F8C6A5]',
    actionLabel: 'Check Café Plot',
    targetTab: 'cafe',
  },
};

export function TutorialOverlay({
  onDismiss,
  onNavigateTab,
  featureIntro = null,
}: TutorialOverlayProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (featureIntro) {
    const intro = FEATURE_INTROS[featureIntro];
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/45 select-none animate-in fade-in duration-200">
        <div className="relative w-full max-w-sm bg-[#FFFFFF] border-2 border-[#EFE4D6] rounded-3xl p-5 shadow-[0_8px_32px_rgba(101,91,89,0.16)] space-y-4">
          <div className="flex items-center justify-between pb-1 border-b border-[#F5EFE6]">
            <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#655B59]">
              <DoodleStar className="w-3.5 h-3.5 text-[#F5C75A]" />
              <span>Something New in Town</span>
            </div>
            <button
              onClick={onDismiss}
              className="p-1 rounded-xl hover:bg-[#FAF4EB] text-[#8F817E] hover:text-[#433835] transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 text-center">
            <div
              className={`w-14 h-14 rounded-2xl ${intro.iconBg} border ${intro.iconBorder} flex items-center justify-center mx-auto shadow-xs`}
            >
              {intro.icon}
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#8F817E] block">
                {intro.badge}
              </span>
              <h3 className="font-display text-base font-bold text-[#433835]">
                {intro.title}
              </h3>
              <p className="text-xs text-[#7A6B58] leading-relaxed">
                {intro.description}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FAF6EE] border border-[#EAE0D0] text-[11px] text-[#6B5A49] text-left flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#7EBA94] shrink-0 mt-0.5" />
              <span className="leading-snug">{intro.tip}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onDismiss}
              className="px-3.5 py-2.5 rounded-xl text-xs font-display font-medium text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB] transition-colors"
            >
              Maybe Later
            </button>
            <button
              type="button"
              onClick={() => {
                if (onNavigateTab) {
                  onNavigateTab(intro.targetTab);
                } else {
                  onDismiss();
                }
              }}
              className="flex-1 py-2.5 bg-[#5E8C61] hover:bg-[#4E7651] active:bg-[#3F6342] text-white font-display text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 min-h-[42px]"
            >
              <span>{intro.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const step = WELCOME_STEPS[currentStepIndex];
  const isLast = currentStepIndex === WELCOME_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      onDismiss();
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 select-none animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-[#FFFFFF] border-2 border-[#EFE4D6] rounded-3xl p-5 shadow-[0_8px_32px_rgba(101,91,89,0.16)] space-y-4">
        <div className="flex items-center justify-between pb-1 border-b border-[#F5EFE6]">
          <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#655B59]">
            <DoodleStar className="w-3.5 h-3.5 text-[#F5C75A]" />
            <span>Little Steps Guide ({currentStepIndex + 1}/{WELCOME_STEPS.length})</span>
          </div>

          <button
            onClick={onDismiss}
            className="p-1 rounded-xl hover:bg-[#FAF4EB] text-[#8F817E] hover:text-[#433835] transition-colors"
            title="Skip Tutorial"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-center">
          <div
            className={`w-14 h-14 rounded-2xl ${step.iconBg} border ${step.iconBorder} flex items-center justify-center mx-auto shadow-xs`}
          >
            {step.icon}
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#8F817E] block">
              {step.badge}
            </span>
            <h3 className="font-display text-base font-bold text-[#433835]">
              {step.title}
            </h3>
            <p className="text-xs text-[#7A6B58] leading-relaxed">
              {step.description}
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF6EE] border border-[#EAE0D0] text-[11px] text-[#6B5A49] text-left flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#7EBA94] shrink-0 mt-0.5" />
            <span className="leading-snug">{step.tip}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 pt-1">
          {WELCOME_STEPS.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentStepIndex
                  ? 'w-5 bg-[#7EBA94]'
                  : 'w-1.5 bg-[#EAE0D0]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onDismiss}
            className="px-3.5 py-2.5 rounded-xl text-xs font-display font-medium text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB] transition-colors"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 py-2.5 bg-[#5E8C61] hover:bg-[#4E7651] active:bg-[#3F6342] text-white font-display text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 min-h-[42px]"
          >
            <span>{isLast ? 'Start Exploring' : 'Next'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
