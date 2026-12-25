/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Quest, QuestCategory, EnergyLevel } from '../types/game';
import { CoinIcon } from './PixelSprites';
import { Check, RefreshCw, Heart, Coffee, BookOpen, Clock, Battery, BatteryLow, BatteryMedium, Sparkles } from 'lucide-react';
import { DoodleStar, DoodleFlower, DoodleSprout } from './CuteDoodles';

interface QuestsViewProps {
  quests: Quest[];
  energyLevel: EnergyLevel | 'all';
  onSelectEnergy: (energy: EnergyLevel | 'all') => void;
  onCompleteQuest: (questId: string) => void;
  onReplaceQuest: (questId: string) => void;
}

export function QuestsView({
  quests,
  energyLevel,
  onSelectEnergy,
  onCompleteQuest,
  onReplaceQuest,
}: QuestsViewProps) {
  const [replacingId, setReplacingId] = useState<string | null>(null);

  const completedCount = quests.filter((q) => q.completed).length;
  const progressPercent = Math.round((completedCount / quests.length) * 100);

  const getCategoryMeta = (cat: QuestCategory) => {
    switch (cat) {
      case 'self-care':
        return {
          label: 'Take Care',
          color: 'text-[#8F3E57]',
          bg: 'bg-[#F7DDE5]',
          border: 'border-[#F2C1CE]',
          icon: Heart,
        };
      case 'everyday':
        return {
          label: 'Everyday Life',
          color: 'text-[#93481E]',
          bg: 'bg-[#FFE4D1]',
          border: 'border-[#F8C6A5]',
          icon: Coffee,
        };
      case 'productive':
        return {
          label: 'Make Progress',
          color: 'text-[#345F8B]',
          bg: 'bg-[#DDECF9]',
          border: 'border-[#B7D3EE]',
          icon: BookOpen,
        };
      case 'mindfulness':
        return {
          label: 'Peace of Mind',
          color: 'text-[#5E3B8F]',
          bg: 'bg-[#EDE4F9]',
          border: 'border-[#E6DAF9]',
          icon: Sparkles,
        };
      case 'growth':
        return {
          label: 'Personal Growth',
          color: 'text-[#285E3B]',
          bg: 'bg-[#DDF0E3]',
          border: 'border-[#BEDDC7]',
          icon: Sparkles,
        };
      default:
        return {
          label: 'Gentle Step',
          color: 'text-[#655B59]',
          bg: 'bg-[#FAF4EB]',
          border: 'border-[#EAE0D0]',
          icon: Sparkles,
        };
    }
  };

  const handleReplace = (questId: string) => {
    setReplacingId(questId);
    setTimeout(() => {
      onReplaceQuest(questId);
      setReplacingId(null);
    }, 250);
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto p-2 sm:p-4 gap-4 select-none touch-pan-y">
      {/* Top Banner / Philosophy */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-[#8F817E] font-medium mb-1">
              <DoodleSprout className="w-4 h-4 text-[#588B69]" />
              <span>TODAY'S GENTLE STEPS</span>
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold font-display text-[#433835]">
                Do small things in real life.
              </h2>
              <DoodleStar className="w-4 h-4 text-[#F5C75A]" />
            </div>
            <p className="text-xs text-[#7A6B58] mt-1 max-w-xl">
              Complete what you feel up for. Rest is always allowed, and your town is waiting with open arms.
            </p>
          </div>

          {/* Daily Progress Counter */}
          <div className="bg-[#FAF4EB] border border-[#EAE0D0] px-4 py-2.5 rounded-2xl flex items-center gap-3.5 shrink-0">
            <div className="text-right">
              <span className="text-[11px] text-[#8F817E] block font-medium">Daily Progress</span>
              <span className="text-sm font-bold font-display text-[#433835]">
                {completedCount} / {quests.length} done
              </span>
            </div>
            <div className="w-10 h-10 rounded-2xl border border-[#BEDDC7] bg-[#DDF0E3] flex items-center justify-center font-display text-xs font-bold text-[#285E3B]">
              {progressPercent}%
            </div>
          </div>
        </div>

        {/* Optional Energy Selector */}
        <div className="mt-4 pt-3.5 border-t border-[#F5EFE6]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-[#655B59] flex items-center gap-1.5 font-display">
              <Battery className="w-4 h-4 text-[#588B69]" />
              How is your energy right now? (Optional)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={() => onSelectEnergy('all')}
              className={`px-3 py-2 rounded-2xl text-xs font-display font-bold transition-all flex flex-col items-start min-h-[48px] ${
                energyLevel === 'all'
                  ? 'bg-[#FAF4EB] text-[#433835] border border-[#EAE0D0] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#8F817E] border border-[#EFE4D6] hover:bg-[#FAF4EB]'
              }`}
            >
              <span>Any Energy</span>
              <span className="text-[10px] font-normal opacity-80">Balanced mix</span>
            </button>

            <button
              onClick={() => onSelectEnergy('low')}
              className={`px-3 py-2 rounded-2xl text-xs font-display font-bold transition-all flex flex-col items-start min-h-[48px] ${
                energyLevel === 'low'
                  ? 'bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#8F817E] border border-[#EFE4D6] hover:bg-[#FAF4EB]'
              }`}
            >
              <div className="flex items-center gap-1">
                <BatteryLow className="w-3.5 h-3.5 text-[#3D7D54]" />
                <span>Low Energy</span>
              </div>
              <span className="text-[10px] font-normal opacity-80">30s – 2 mins</span>
            </button>

            <button
              onClick={() => onSelectEnergy('medium')}
              className={`px-3 py-2 rounded-2xl text-xs font-display font-bold transition-all flex flex-col items-start min-h-[48px] ${
                energyLevel === 'medium'
                  ? 'bg-[#FFE4D1] text-[#93481E] border border-[#F8C6A5] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#8F817E] border border-[#EFE4D6] hover:bg-[#FAF4EB]'
              }`}
            >
              <div className="flex items-center gap-1">
                <BatteryMedium className="w-3.5 h-3.5 text-[#A05328]" />
                <span>Medium Energy</span>
              </div>
              <span className="text-[10px] font-normal opacity-80">2 – 5 mins</span>
            </button>

            <button
              onClick={() => onSelectEnergy('high')}
              className={`px-3 py-2 rounded-2xl text-xs font-display font-bold transition-all flex flex-col items-start min-h-[48px] ${
                energyLevel === 'high'
                  ? 'bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#8F817E] border border-[#EFE4D6] hover:bg-[#FAF4EB]'
              }`}
            >
              <div className="flex items-center gap-1">
                <Battery className="w-3.5 h-3.5 text-[#9C4A65]" />
                <span>High Energy</span>
              </div>
              <span className="text-[10px] font-normal opacity-80">5 – 15 mins</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quests Stack */}
      <div className="flex flex-col gap-3">
        {quests.map((quest, index) => {
          const meta = getCategoryMeta(quest.category);
          const CatIcon = meta.icon;

          return (
            <div
              key={quest.id}
              className={`relative rounded-3xl border transition-all p-4 sm:p-5 ${
                quest.completed
                  ? 'bg-[#FAFDFB] border-[#D4EBD9]'
                  : 'bg-[#FFFFFF] border-[#EFE4D6] shadow-[0_2px_12px_rgba(101,91,89,0.03)] hover:shadow-sm'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                <div className="flex items-start gap-3.5 min-w-0">
                  {/* Quest Number or Checkmark */}
                  <div
                    className={`w-10 h-10 rounded-2xl border flex items-center justify-center font-display font-bold shrink-0 transition-transform ${
                      quest.completed
                        ? 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B] scale-105'
                        : 'bg-[#FAF4EB] border-[#EAE0D0] text-[#655B59]'
                    }`}
                  >
                    {quest.completed ? <Check className="w-5 h-5" /> : `0${index + 1}`}
                  </div>

                  <div className="min-w-0 flex-1">
                    {/* Category & Duration */}
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8F817E] mb-1">
                      <span className={`px-2 py-0.5 rounded-lg text-[11px] font-display font-bold flex items-center gap-1 ${meta.bg} ${meta.color}`}>
                        <CatIcon className="w-3 h-3" />
                        {meta.label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#B2A59E]" />
                        {quest.durationMinutes}
                      </span>
                    </div>

                    <h3
                      className={`text-sm sm:text-base font-bold font-display ${
                        quest.completed ? 'text-[#588B69] line-through opacity-75' : 'text-[#433835]'
                      }`}
                    >
                      {quest.title}
                    </h3>
                    <p className="text-xs text-[#7A6B58] mt-1 leading-relaxed">
                      {quest.description}
                    </p>
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F5EFE6]">
                  {/* Coin Reward pill */}
                  <div className="flex items-center gap-1 bg-[#FFF0BD]/80 border border-[#F5DE88] px-2.5 py-1 rounded-xl text-xs font-bold font-display text-[#7E570C]">
                    <span>+{quest.coinReward}</span>
                    <CoinIcon className="w-3.5 h-3.5" />
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {!quest.completed && (
                      <button
                        onClick={() => handleReplace(quest.id)}
                        disabled={replacingId === quest.id}
                        className="p-2 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] border border-[#EAE0D0] transition-transform active:scale-95 disabled:opacity-50 min-h-[38px] min-w-[38px] flex items-center justify-center"
                        title="Swap for another gentle suggestion"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${replacingId === quest.id ? 'animate-spin' : ''}`}
                        />
                      </button>
                    )}

                    {quest.completed ? (
                      <span className="px-3.5 py-1.5 bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] rounded-2xl text-xs font-bold font-display flex items-center gap-1 shadow-xs min-h-[38px]">
                        <Check className="w-3.5 h-3.5" />
                        Done!
                      </span>
                    ) : (
                      <button
                        onClick={() => onCompleteQuest(quest.id)}
                        className="px-4 py-2 bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] border border-[#EFC0CD] rounded-2xl text-xs font-bold font-display shadow-xs transition-all active:scale-95 min-h-[38px]"
                      >
                        I did it!
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Encouragement Footer */}
      <div className="p-4 bg-[#FAF4EB] border border-[#EAE0D0] rounded-3xl text-center text-xs text-[#7A6B58]">
        🌱 Remember: Missing days never removes your coins or buildings. Take things at your own gentle pace.
      </div>
    </div>
  );
}
