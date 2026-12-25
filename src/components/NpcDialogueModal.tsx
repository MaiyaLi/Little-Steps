/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TownNpc, isQuestOnCooldown } from '../data/npcCatalog';
import { NpcQuest, NpcQuestState } from '../types/game';
import { CoinIcon } from './PixelSprites';
import { X, Check, Sparkles, Heart, Compass, Clock, AlertCircle } from 'lucide-react';
import { DoodleStar, DoodleFlower } from './CuteDoodles';
import { playQuestCompleteSound, playNpcTalkSound, playCoinSound } from '../utils/audio';

interface NpcDialogueModalProps {
  npc: TownNpc;
  questState: NpcQuestState;
  soundEnabled?: boolean;
  onClose: () => void;
  onAcceptQuest: (quest: NpcQuest) => void;
  onCompleteQuest: (questId: string, rewardGold: number) => void;
  onAbandonQuest: () => void;
}

export function NpcDialogueModal({
  npc,
  questState,
  soundEnabled = true,
  onClose,
  onAcceptQuest,
  onCompleteQuest,
  onAbandonQuest,
}: NpcDialogueModalProps) {
  const activeQuest = questState.activeQuest;
  const isThisNpcActive = activeQuest?.npcId === npc.id;
  const isOtherNpcActive = activeQuest && activeQuest.npcId !== npc.id;
  const cdInfo = isQuestOnCooldown(npc.quest.id, questState.cooldowns);

  const handleAccept = () => {
    playNpcTalkSound(soundEnabled);
    const newQuest: NpcQuest = {
      id: npc.quest.id,
      npcId: npc.id,
      npcName: npc.name,
      title: npc.quest.title,
      description: npc.quest.description,
      objectiveText: npc.quest.objectiveText,
      targetCount: npc.quest.targetCount,
      currentCount: 0,
      rewardGold: npc.quest.rewardGold,
      status: 'active',
      activityType: npc.quest.activityType,
      acceptedAt: new Date().toISOString(),
    };
    onAcceptQuest(newQuest);
  };

  const handleClaimReward = () => {
    playQuestCompleteSound(soundEnabled);
    playCoinSound(soundEnabled);
    onCompleteQuest(npc.quest.id, npc.quest.rewardGold);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/50 select-none animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl shadow-[0_12px_40px_rgba(101,91,89,0.18)] p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 overflow-hidden">
        {/* Top Header with Portrait */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-xs border border-black/10 shrink-0"
              style={{ backgroundColor: npc.avatarColor }}
            >
              {npc.role === 'Florist' && '🌸'}
              {npc.role === 'Gardener' && '🌱'}
              {npc.role === 'Café Owner' && '☕'}
              {npc.role === 'Librarian' && '📖'}
              {npc.role === 'Lakeside Resident' && '🐟'}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-base sm:text-lg font-bold font-display text-[#433835] truncate">
                  {npc.name}
                </h3>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#FAF4EB] border border-[#EAE0D0] text-[#7A6B58]">
                  {npc.role}
                </span>
              </div>
              <p className="text-xs text-[#8F817E] truncate font-medium">
                {npc.title}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] transition-colors"
            title="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* NPC Bio Note */}
        <p className="text-xs text-[#7A6B58] italic bg-[#FAF7F2] p-2.5 rounded-2xl border border-[#F2ECE0] leading-relaxed">
          {npc.bio}
        </p>

        {/* 1. If another NPC quest is currently active */}
        {isOtherNpcActive && (
          <div className="bg-[#FFF8F3] border border-[#FCE2D2] p-3.5 rounded-2xl flex flex-col gap-2">
            <p className="text-xs text-[#433835] leading-relaxed">
              {npc.dialogueGreeting}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#94491D] font-medium pt-1 border-t border-[#FCE2D2]">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>
                You are currently helping <strong>{activeQuest.npcName}</strong> with &ldquo;{activeQuest.title}&rdquo;. Finish or pause that activity whenever you are ready!
              </span>
            </div>
          </div>
        )}

        {/* 2. If this NPC quest is already active */}
        {isThisNpcActive && (
          <div className="bg-[#F4FAF5] border border-[#D4EBD9] p-3.5 rounded-2xl flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#285E3B] font-display">
                {activeQuest.title}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-[#7E570C] bg-[#FFF9E6] px-2 py-0.5 rounded-lg border border-[#F5DE88]">
                <CoinIcon className="w-3.5 h-3.5" />
                <span>+{activeQuest.rewardGold}</span>
              </div>
            </div>

            <p className="text-xs text-[#3E4F42] leading-relaxed">
              {activeQuest.currentCount >= activeQuest.targetCount
                ? npc.quest.dialogueComplete
                : npc.quest.dialogueProgress}
            </p>

            {/* Objective Progress */}
            <div className="bg-white/80 border border-[#D4EBD9] p-2.5 rounded-xl flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#2D6643] font-semibold">{npc.quest.objectiveText}</span>
                <span className="font-bold text-[#285E3B]">
                  {activeQuest.currentCount} / {activeQuest.targetCount}
                </span>
              </div>
              <div className="w-full bg-[#E8F4EC] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#68A87C] h-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (activeQuest.currentCount / activeQuest.targetCount) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-1">
              {activeQuest.currentCount >= activeQuest.targetCount ? (
                <button
                  onClick={handleClaimReward}
                  className="w-full py-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-xl text-xs font-bold font-display shadow-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-[#F5C75A]" />
                  <span>Complete & Claim {activeQuest.rewardGold} Gold</span>
                </button>
              ) : (
                <button
                  onClick={onAbandonQuest}
                  className="text-xs text-[#8F817E] hover:text-[#8F3E57] px-3 py-1.5 rounded-lg transition-colors"
                >
                  Abandon Activity (No penalty)
                </button>
              )}
            </div>
          </div>
        )}

        {/* 3. If on cooldown */}
        {!isThisNpcActive && !isOtherNpcActive && cdInfo.onCooldown && (
          <div className="bg-[#FAF4EB] border border-[#EAE0D0] p-3.5 rounded-2xl flex flex-col gap-2">
            <p className="text-xs text-[#433835] leading-relaxed">
              {npc.dialogueGreeting}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#8F817E] pt-1 border-t border-[#EAE0D0]">
              <Clock className="w-3.5 h-3.5" />
              <span>
                You completed this activity earlier today. Available again in ~{cdInfo.remainingMinutes}m.
              </span>
            </div>
          </div>
        )}

        {/* 4. If ready to offer quest */}
        {!isThisNpcActive && !isOtherNpcActive && !cdInfo.onCooldown && (
          <div className="flex flex-col gap-3">
            <div className="bg-[#FAF4EB] border border-[#EAE0D0] p-3.5 rounded-2xl">
              <p className="text-xs text-[#433835] leading-relaxed">
                {npc.quest.dialogueOffer}
              </p>
            </div>

            <div className="bg-[#FFFDF9] border border-[#EFE4D6] p-3 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#433835] block">
                  {npc.quest.title}
                </span>
                <span className="text-[11px] text-[#8F817E]">
                  {npc.quest.objectiveText} ({npc.quest.targetCount})
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-[#7E570C] bg-[#FFF9E6] px-2.5 py-1 rounded-xl border border-[#F5DE88]">
                <CoinIcon className="w-3.5 h-3.5" />
                <span>+{npc.quest.rewardGold} Gold</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] rounded-2xl text-xs font-bold font-display"
              >
                Maybe Later
              </button>
              <button
                onClick={handleAccept}
                className="px-5 py-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-2xl text-xs font-bold font-display shadow-xs flex items-center gap-1.5 transition-all active:scale-95"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Accept Activity</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
