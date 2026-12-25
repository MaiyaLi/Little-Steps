/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Footprints,
  Compass,
  Hammer,
  CheckCircle2,
  Heart,
  ArrowRight,
  X,
  Sparkles,
} from 'lucide-react';
import { DoodleStar, DoodleFlower } from './CuteDoodles';

interface TutorialOverlayProps {
  onDismiss: () => void;
  onNavigateTab?: (tab: string) => void;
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

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Walking in Your Town',
    badge: 'Step 1: Movement',
    description:
      'Use the touch joystick in the bottom-left corner on your phone (or WASD / arrow keys on keyboard) to walk around your village meadow.',
    tip: 'Your villager automatically walks along stone paths and bridges!',
    icon: <Footprints className="w-6 h-6 text-[#2D6643]" />,
    iconBg: 'bg-[#DDF0E3]',
    iconBorder: 'border-[#BEDDC7]',
  },
  {
    title: 'Camera & Perspectives',
    badge: 'Step 2: Camera',
    description:
      'Toggle between Walk View (which follows your villager closely) and Aerial View (an overhead view for planning and placing furniture).',
    tip: 'Drag anywhere on screen to smoothly orbit or pan your angle.',
    icon: <Compass className="w-6 h-6 text-[#2C5E7A]" />,
    iconBg: 'bg-[#E3EFF7]',
    iconBorder: 'border-[#BCD4E6]',
  },
  {
    title: 'Decorating & Building',
    badge: 'Step 3: Build Catalog',
    description:
      'Tap the Build tab to browse handcrafted 3D trees, cozy benches, garden flowers, stone paths, and your signature café blueprint.',
    tip: 'Tapping "Place in Town" lets you drag items to any valid grid cell!',
    icon: <Hammer className="w-6 h-6 text-[#94491D]" />,
    iconBg: 'bg-[#FFE4D1]',
    iconBorder: 'border-[#F8C6A5]',
  },
  {
    title: 'Today’s Gentle Steps',
    badge: 'Step 4: Real-Life Habits',
    description:
      'Complete small real-life self-care, mindfulness, and everyday steps (like drinking water, taking a breath, or tidying a desk) to earn Gold.',
    tip: 'No timers, no streaks, and no pressure—every small step counts.',
    icon: <CheckCircle2 className="w-6 h-6 text-[#8A6A12]" />,
    iconBg: 'bg-[#FFF2B2]',
    iconBorder: 'border-[#FDECB2]',
  },
  {
    title: 'Companions & Community',
    badge: 'Step 5: Companions',
    description:
      'Adopt adorable animal companions (cats, dogs, rabbits, ducks, and more), welcome visiting townsfolk, and enjoy your peaceful sanctuary.',
    tip: 'You can replay this tutorial anytime from the Settings tab.',
    icon: <Heart className="w-6 h-6 text-[#8F3E57]" />,
    iconBg: 'bg-[#F7DDE5]',
    iconBorder: 'border-[#EFC0CD]',
  },
];

export function TutorialOverlay({ onDismiss, onNavigateTab }: TutorialOverlayProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const step = TUTORIAL_STEPS[currentStepIndex];
  const isLast = currentStepIndex === TUTORIAL_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      onDismiss();
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 select-none animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-[#FFFFFF] border-2 border-[#EFE4D6] rounded-3xl p-5 shadow-[0_8px_32px_rgba(101,91,89,0.16)] space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-1 border-b border-[#F5EFE6]">
          <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#655B59]">
            <DoodleStar className="w-3.5 h-3.5 text-[#F5C75A]" />
            <span>Little Steps Guide ({currentStepIndex + 1}/{TUTORIAL_STEPS.length})</span>
          </div>

          <button
            onClick={onDismiss}
            className="p-1 rounded-xl hover:bg-[#FAF4EB] text-[#8F817E] hover:text-[#433835] transition-colors"
            title="Skip Tutorial"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Visual & Card */}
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

          {/* Calming Tip Box */}
          <div className="p-2.5 rounded-xl bg-[#FAF6EE] border border-[#EAE0D0] text-[11px] text-[#6B5A49] text-left flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#7EBA94] shrink-0 mt-0.5" />
            <span className="leading-snug">{step.tip}</span>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-1.5 pt-1">
          {TUTORIAL_STEPS.map((_, idx) => (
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

        {/* Actions Bar */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onDismiss}
            className="px-3.5 py-2.5 rounded-xl text-xs font-display font-medium text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB] transition-colors"
          >
            Skip Guide
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 py-2.5 bg-[#5E8C61] hover:bg-[#4E7651] active:bg-[#3F6342] text-white font-display text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 min-h-[42px]"
          >
            <span>{isLast ? 'Got It! Start Exploring' : 'Next Step'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
