/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Quest, QuestCategory, TaskDifficulty, GameState, PetCareAction } from '../types/game';
import { CoinIcon } from './PixelSprites';
import {
  Check,
  RefreshCw,
  Home,
  Heart,
  Droplets,
  Coffee,
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  Plus,
  X,
  Compass,
  Footprints,
  Palette,
  MessageCircle,
  Moon,
  Search,
  ChevronRight,
  Smile,
} from 'lucide-react';
import {
  DoodleSun,
  DoodleFlower,
  DoodleStar,
  WashiTape,
} from './CuteDoodles';
import { ALL_QUEST_TEMPLATES, QuestTemplate } from '../data/questCatalog';

interface TodayViewProps {
  gameState: GameState;
  quests: Quest[];
  todayDate: string;
  onCompleteQuest: (questId: string) => void;
  onReplaceQuest: (questId: string) => void;
  onSkipQuest?: (questId: string) => void;
  onAddCustomQuest?: (
    title: string,
    category: QuestCategory,
    durationMinutes: string,
    difficulty?: TaskDifficulty
  ) => void;
  onSelectFromCatalog?: (template: QuestTemplate) => void;
  onClaimDailyPetCare?: (action: PetCareAction) => void;
  onPetAffection?: () => void;
  onNavigateTab: (tab: any) => void;
}

export function TodayView({
  gameState,
  quests,
  onCompleteQuest,
  onReplaceQuest,
  onSkipQuest,
  onAddCustomQuest,
  onSelectFromCatalog,
  onPetAffection,
  onNavigateTab,
}: TodayViewProps) {
  const [showAddCustom, setShowAddCustom] = useState(false);
  const [showBrowseCatalog, setShowBrowseCatalog] = useState(false);
  const [selectedBrowseCategory, setSelectedBrowseCategory] = useState<QuestCategory>('self-care');
  const [customTitle, setCustomTitle] = useState('');
  const [customCategory, setCustomCategory] = useState<QuestCategory>('self-care');
  const [customDifficulty, setCustomDifficulty] = useState<TaskDifficulty>('small');
  const [customDuration, setCustomDuration] = useState('3 mins');

  const activePet =
    gameState.petState.pets.find((p) => p.id === gameState.petState.activePetId) ||
    gameState.petState.pets[0];

  // Friendly date display
  const friendlyDate = new Date().toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  // Time-of-day greeting
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? 'Good morning'
      : currentHour < 17
      ? 'Good afternoon'
      : 'Good evening';

  const dailyTasks = quests;
  const completedTasksCount = dailyTasks.filter((q) => q.completed).length;
  const allTasksCompleted = completedTasksCount === dailyTasks.length && dailyTasks.length > 0;

  // Gold earned today from completed tasks
  const goldEarnedToday = dailyTasks
    .filter((q) => q.completed)
    .reduce((sum, q) => sum + (q.coinReward || 10), 0);

  // Category visual metadata with delicate pastel tones
  const getCategoryDetails = (category: QuestCategory) => {
    switch (category) {
      case 'self-care':
        return {
          label: 'Self-Care',
          subtitle: 'Hydration, refreshing wash, or comfort',
          icon: Droplets,
          cardBg: 'bg-[#F4FAF5]',
          border: 'border-[#D4EBD9]',
          badgeText: 'text-[#2D6643]',
          badgeBg: 'bg-[#DDF0E3]',
        };
      case 'rest':
        return {
          label: 'Rest & Relax',
          subtitle: 'Screen break, stillness, or quiet rest',
          icon: Moon,
          cardBg: 'bg-[#FAF6FD]',
          border: 'border-[#EADCF8]',
          badgeText: 'text-[#5F3B8F]',
          badgeBg: 'bg-[#EFE4FA]',
        };
      case 'productive':
      case 'everyday':
        return {
          label: 'Productivity',
          subtitle: 'Tidy a corner, clean desk, or prepare',
          icon: Coffee,
          cardBg: 'bg-[#FFF8F3]',
          border: 'border-[#FCE2D2]',
          badgeText: 'text-[#94491D]',
          badgeBg: 'bg-[#FFE4D1]',
        };
      case 'learning':
      case 'growth':
        return {
          label: 'Learning',
          subtitle: 'Read pages, study concept, or practice',
          icon: BookOpen,
          cardBg: 'bg-[#F4F8FD]',
          border: 'border-[#D8E7F9]',
          badgeText: 'text-[#345F8B]',
          badgeBg: 'bg-[#DDECF9]',
        };
      case 'movement':
        return {
          label: 'Movement',
          subtitle: 'Gentle walk, light stretch, or stroll',
          icon: Footprints,
          cardBg: 'bg-[#F5FBF7]',
          border: 'border-[#D2EEDD]',
          badgeText: 'text-[#285E3B]',
          badgeBg: 'bg-[#DBF3E4]',
        };
      case 'creativity':
        return {
          label: 'Creativity',
          subtitle: 'Doodle, write a thought, or photograph',
          icon: Palette,
          cardBg: 'bg-[#FDF6FA]',
          border: 'border-[#F8D9EC]',
          badgeText: 'text-[#8F2E6F]',
          badgeBg: 'bg-[#F9E2F0]',
        };
      case 'social':
        return {
          label: 'Social Connection',
          subtitle: 'Check in with a friend or express thanks',
          icon: MessageCircle,
          cardBg: 'bg-[#FFFDF4]',
          border: 'border-[#FAEFC2]',
          badgeText: 'text-[#8A6A12]',
          badgeBg: 'bg-[#FFF4B8]',
        };
      case 'mindfulness':
      default:
        return {
          label: 'Mindfulness',
          subtitle: 'Calm breathing, gratitude, or quiet',
          icon: Heart,
          cardBg: 'bg-[#F9F6FE]',
          border: 'border-[#E6DAF9]',
          badgeText: 'text-[#5E3B8F]',
          badgeBg: 'bg-[#EDE4F9]',
        };
    }
  };

  const getDifficultyDetails = (difficulty?: TaskDifficulty) => {
    switch (difficulty) {
      case 'tiny':
        return {
          label: 'Tiny Step',
          dots: '✦',
          colorClass: 'text-[#2D6643] bg-[#E8F5ED] border-[#CDE8D8]',
        };
      case 'growing':
        return {
          label: 'Growing Step',
          dots: '✦✦✦',
          colorClass: 'text-[#8A5A12] bg-[#FFF5E0] border-[#FCE2B8]',
        };
      case 'small':
      default:
        return {
          label: 'Small Step',
          dots: '✦✦',
          colorClass: 'text-[#345F8B] bg-[#EBF3FB] border-[#D0E3F7]',
        };
    }
  };

  const handleCreateCustomStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    if (onAddCustomQuest) {
      onAddCustomQuest(customTitle, customCategory, customDuration, customDifficulty);
    }
    setCustomTitle('');
    setShowAddCustom(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-2.5 sm:gap-4 select-none touch-pan-y pb-6 sm:pb-8">
      {/* 1. Compact Header Bar: Date, Gold, Progress */}
      <div className="relative bg-[#FFFFFF] border border-[#EFE4D6] rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-[0_2px_12px_rgba(101,91,89,0.03)] overflow-hidden">
        <div className="hidden sm:block absolute top-0 right-6">
          <WashiTape />
        </div>

        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-display">
            <DoodleSun className="w-3.5 h-3.5 text-[#F5C75A] shrink-0" />
            <span className="font-semibold text-[#655B59]">{friendlyDate}</span>
            <span className="text-[#C4B7AC]">·</span>
            <span className="text-[#8F817E] text-[11px]">
              {completedTasksCount}/{dailyTasks.length} done
            </span>
          </div>

          <div className="flex items-center gap-2">
            {goldEarnedToday > 0 && (
              <span className="text-[10px] font-display font-semibold text-[#285E3B] bg-[#DDF0E3] px-2 py-0.5 rounded-lg hidden xs:inline">
                +{goldEarnedToday} today
              </span>
            )}
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-[#FFF9E6] border border-[#F5DE88] text-xs font-display font-bold text-[#7E570C]">
              <CoinIcon className="w-3.5 h-3.5" />
              <span>{gameState.gold}</span>
            </div>
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <h1 className="font-display text-base sm:text-xl font-bold text-[#433835]">
              {greeting}, friend.
            </h1>
            <DoodleStar className="w-3.5 h-3.5 text-[#F5C75A] shrink-0" />
          </div>
          <span className="text-[11px] text-[#7A6B58] hidden sm:inline">
            One gentle step is already enough.
          </span>
        </div>

        {/* Slim Daily Progress Bar */}
        <div className="mt-2.5 flex items-center gap-1.5">
          {dailyTasks.map((t, idx) => (
            <div
              key={t.id || idx}
              className={`h-1.5 sm:h-2 flex-1 rounded-full transition-all duration-300 ${
                t.completed ? 'bg-[#7EBA94]' : 'bg-[#EFE8DD]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Completion Celebration (when all are done) */}
      {allTasksCompleted && (
        <div className="bg-[#EDF7F0] border border-[#BEDDC7] rounded-2xl p-2.5 sm:p-3.5 flex items-center gap-2.5 text-xs text-[#285E3B]">
          <div className="w-7 h-7 rounded-xl bg-[#DDF0E3] flex items-center justify-center shrink-0">
            <DoodleFlower className="w-3.5 h-3.5 text-[#285E3B]" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="font-display font-bold text-xs sm:text-sm text-[#245234] block">
              You did enough for today ✨
            </span>
            <p className="text-[11px] text-[#3E6B4B] truncate">
              Every small step made a real difference. Enjoy your peaceful town.
            </p>
          </div>
        </div>
      )}

      {/* 2. Today's Gentle Steps Section Header */}
      <div className="flex items-center justify-between px-0.5 pt-0.5">
        <div>
          <h2 className="font-display text-sm sm:text-base font-bold text-[#433835]">
            Today's Gentle Steps
          </h2>
          <p className="text-[10px] sm:text-[11px] text-[#8F817E]">
            At your own pace · Self-reported · No pressure
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowBrowseCatalog(true)}
            className="px-2.5 py-1.5 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-xs font-display font-medium text-[#655B59] hover:text-[#433835] flex items-center gap-1 shadow-xs transition-all active:scale-95 min-h-[36px]"
            title="Browse all gentle activity suggestions"
          >
            <Compass className="w-3.5 h-3.5 text-[#7A6B58]" />
            <span className="hidden xs:inline">Browse Ideas</span>
          </button>

          <button
            onClick={() => setShowAddCustom(true)}
            className="px-3 py-1.5 rounded-xl bg-[#FFFDF7] hover:bg-[#FAF4EB] border border-[#EAE0D0] text-xs font-display font-bold text-[#655B59] hover:text-[#433835] flex items-center gap-1 shadow-xs transition-all active:scale-95 min-h-[36px]"
          >
            <Plus className="w-3.5 h-3.5 text-[#2D6643]" />
            <span>Add Step</span>
          </button>
        </div>
      </div>

      {/* 3. Task List - Immediately Visible and Interactive */}
      <div className="flex flex-col gap-2 sm:gap-2.5">
        {dailyTasks.map((quest) => {
          const meta = getCategoryDetails(quest.category);
          const diff = getDifficultyDetails(quest.difficulty);
          const CategoryIcon = meta.icon;

          return (
            <div
              key={quest.id}
              className={`rounded-2xl border p-3 sm:p-4 transition-all duration-200 shadow-xs ${
                quest.completed
                  ? 'bg-[#FAFDFB] border-[#D4EBD9]'
                  : `${meta.cardBg} ${meta.border} hover:shadow-sm`
              }`}
            >
              {/* Card Top: Category, Difficulty & Reward */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                  <span
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-display font-bold flex items-center gap-1 shrink-0 ${meta.badgeBg} ${meta.badgeText}`}
                  >
                    <CategoryIcon className="w-3 h-3" />
                    <span>{meta.label}</span>
                  </span>

                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[9px] font-display font-semibold border ${diff.colorClass}`}
                  >
                    {diff.label}
                  </span>

                  <span className="text-[10px] sm:text-[11px] text-[#8F817E]">
                    · {quest.durationMinutes}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-display font-bold text-[#7E570C] bg-[#FFF0BD]/90 border border-[#F5DE88] px-2 py-0.5 rounded-lg shrink-0">
                  <span>+{quest.coinReward}</span>
                  <CoinIcon className="w-3 h-3" />
                </div>
              </div>

              {/* Title & Description */}
              <div className="mb-2.5">
                <h3
                  className={`font-display text-xs sm:text-sm font-bold ${
                    quest.completed ? 'text-[#588B69] line-through opacity-80' : 'text-[#433835]'
                  }`}
                >
                  {quest.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#7A6B58] leading-relaxed mt-0.5 line-clamp-2">
                  {quest.description}
                </p>
              </div>

              {/* Card Actions: Swap / Skip / I did it! */}
              <div className="pt-2 border-t border-[#EAE0D0]/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {!quest.completed && (
                    <>
                      <button
                        onClick={() => onReplaceQuest(quest.id)}
                        className="px-2 py-1 rounded-lg text-[11px] font-display font-medium text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF] border border-transparent hover:border-[#EAE0D0] flex items-center gap-1 transition-colors min-h-[36px]"
                        title="Swap for a different gentle suggestion"
                      >
                        <RefreshCw className="w-3 h-3 text-[#B2A59E]" />
                        <span>Swap</span>
                      </button>

                      {onSkipQuest && (
                        <button
                          onClick={() => onSkipQuest(quest.id)}
                          className="px-2 py-1 rounded-lg text-[11px] font-display font-medium text-[#A0938C] hover:text-[#8F3E57] hover:bg-[#FFFFFF] border border-transparent hover:border-[#F2C1CE] flex items-center gap-0.5 transition-colors min-h-[36px]"
                          title="Skip this step without penalty"
                        >
                          <span>Skip</span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                <div>
                  {quest.completed ? (
                    <div className="px-3 py-1.5 rounded-xl bg-[#DDF0E3] border border-[#BEDDC7] text-[#285E3B] text-xs font-display font-bold flex items-center gap-1.5 shadow-xs min-h-[40px]">
                      <Check className="w-3.5 h-3.5 text-[#285E3B]" />
                      <span>Completed!</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => onCompleteQuest(quest.id)}
                      className="px-4 py-2 bg-[#F7DDE5] hover:bg-[#F2C8D4] active:bg-[#EAAFB8] text-[#8F3E57] border border-[#EFC0CD] text-xs font-display font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-all active:scale-95 min-h-[44px]"
                    >
                      <Check className="w-4 h-4" />
                      <span>I did it!</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Compact Secondary Links: Town, Daily Word, & Pet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5 pt-1">
        {/* Visit Town Card */}
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-2xl p-3 shadow-xs flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-[#285E3B] shrink-0">
              <Home className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-xs font-bold text-[#433835] truncate">
                Visit Your Town
              </h3>
              <p className="text-[10px] text-[#7A6B58] truncate">
                Stroll, meet neighbors & decorate
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('town')}
            className="px-3 py-1.5 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#433835] font-display text-xs font-bold rounded-xl border border-[#EAE0D0] transition-all active:scale-95 flex items-center gap-1 shrink-0 min-h-[38px]"
          >
            <span>Visit</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#7A6B58]" />
          </button>
        </div>

        {/* Daily Word Puzzle Card */}
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-2xl p-3 shadow-xs flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-xl bg-[#FFF0BD] border border-[#F5DE88] flex items-center justify-center text-[#7E570C] shrink-0">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-xs font-bold text-[#433835] truncate">
                  Daily Word
                </h3>
                {gameState.dailyWordState?.status === 'won' && (
                  <span className="text-[9px] font-bold text-[#285E3B] bg-[#DDF0E3] px-1.5 py-0.2 rounded-md">
                    ✓ Solved
                  </span>
                )}
              </div>
              <p className="text-[10px] text-[#7A6B58] truncate">
                {gameState.dailyWordState?.status === 'won'
                  ? 'Word solved! Up to +100 Gold'
                  : '5-letter cozy word · +Gold'}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('word_puzzle')}
            className="px-3 py-1.5 bg-[#FFF0BD] hover:bg-[#FDE89D] text-[#7E570C] font-display text-xs font-bold rounded-xl border border-[#F5DE88] transition-all active:scale-95 flex items-center gap-1 shrink-0 min-h-[38px]"
          >
            <span>{gameState.dailyWordState?.status === 'won' ? 'View' : 'Play'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#7E570C]" />
          </button>
        </div>

        {/* Optional Pet Companion Card */}
        {gameState.petState.unlocked && activePet && (
          <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-3 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base shrink-0">🐾</span>
              <div className="min-w-0">
                <span className="font-display text-xs font-bold text-[#433835] block truncate">
                  {activePet.name}
                </span>
                <span className="text-[10px] text-[#7A6B58] block truncate">
                  Resting peacefully
                </span>
              </div>
            </div>

            <button
              onClick={onPetAffection}
              className="px-3 py-1.5 bg-[#FFFFFF] hover:bg-[#FDF6F8] border border-[#F2C1CE] rounded-xl text-xs font-display font-bold text-[#8F3E57] shrink-0 transition-all flex items-center gap-1 shadow-xs active:scale-95 min-h-[38px]"
            >
              <Heart className="w-3 h-3 fill-[#F2A2B5] text-[#F2A2B5]" />
              <span>Pet</span>
            </button>
          </div>
        )}
      </div>

      {/* 5. Optional Browse More Ideas Modal */}
      {showBrowseCatalog && (
        <div className="fixed inset-0 z-50 bg-[#433835]/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="fixed inset-0"
            onClick={() => setShowBrowseCatalog(false)}
          />
          <div className="relative z-10 w-full sm:max-w-xl bg-[#FFFFFF] border-t sm:border border-[#EFE4D6] rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-[0_12px_40px_rgba(101,91,89,0.18)] max-h-[85vh] flex flex-col gap-3">
            <div className="w-10 h-1 bg-[#E8DFC8] rounded-full mx-auto sm:hidden" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#7A6B58]" />
                <h3 className="font-display text-sm sm:text-base font-bold text-[#433835]">
                  Browse Step Ideas
                </h3>
              </div>
              <button
                onClick={() => setShowBrowseCatalog(false)}
                className="w-7 h-7 rounded-lg hover:bg-[#F5EFE6] flex items-center justify-center text-[#8F817E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#7A6B58]">
              Browse ideas for gentle self-care, learning, and mindfulness. You can choose to add one or simply look through for inspiration!
            </p>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
              {(
                [
                  'self-care',
                  'rest',
                  'productive',
                  'learning',
                  'movement',
                  'creativity',
                  'social',
                  'mindfulness',
                ] as QuestCategory[]
              ).map((cat) => {
                const meta = getCategoryDetails(cat);
                const isSelected = selectedBrowseCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedBrowseCategory(cat)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-display font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#433835] text-white shadow-xs'
                        : 'bg-[#FAF4EB] text-[#655B59] hover:bg-[#F2ECE0]'
                    }`}
                  >
                    <span>{meta.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Ideas List */}
            <div className="flex-1 overflow-y-auto max-h-[48vh] flex flex-col gap-2 pr-1">
              {ALL_QUEST_TEMPLATES.filter((t) => t.category === selectedBrowseCategory).map(
                (template) => {
                  const diff = getDifficultyDetails(template.difficulty);
                  return (
                    <div
                      key={template.id}
                      className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DD] flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span
                            className={`px-1.5 py-0.2 rounded text-[9px] font-display font-semibold border ${diff.colorClass}`}
                          >
                            {diff.label}
                          </span>
                          <span className="text-[10px] text-[#8F817E]">
                            · {template.durationMinutes}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-[#433835] font-display">
                          {template.title}
                        </h4>
                        <p className="text-[11px] text-[#7A6B58] line-clamp-1 mt-0.5">
                          {template.description}
                        </p>
                      </div>

                      {onSelectFromCatalog && (
                        <button
                          onClick={() => {
                            onSelectFromCatalog(template);
                            setShowBrowseCatalog(false);
                          }}
                          className="px-3 py-1.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] text-xs font-bold font-display rounded-xl shrink-0 transition-all active:scale-95"
                        >
                          Pick Step
                        </button>
                      )}
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. Custom Step Modal */}
      {showAddCustom && (
        <div className="fixed inset-0 z-50 bg-[#433835]/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="fixed inset-0"
            onClick={() => setShowAddCustom(false)}
          />
          <form
            onSubmit={handleCreateCustomStep}
            className="relative z-10 w-full sm:max-w-md bg-[#FFFFFF] border-t sm:border border-[#DDF0E3] rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-[0_8px_32px_rgba(45,102,67,0.12)] space-y-3.5 max-h-[85vh] overflow-y-auto"
          >
            <div className="w-10 h-1 bg-[#E8DFC8] rounded-full mx-auto sm:hidden" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#DDF0E3] flex items-center justify-center text-[#2D6643]">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <h3 className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                  Add Your Own Real-Life Step
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddCustom(false)}
                className="w-7 h-7 rounded-lg hover:bg-[#F5EFE6] flex items-center justify-center text-[#8F817E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-display font-semibold text-[#655B59] block">
                What small step would you like to take?
              </label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., Water my basil plant, Drink a glass of water..."
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl text-xs sm:text-sm text-[#433835] placeholder-[#A89C94] focus:outline-none focus:ring-1 focus:ring-[#2D6643]"
                autoFocus
                maxLength={80}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-display font-semibold text-[#655B59] block">
                  Category
                </label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as QuestCategory)}
                  className="w-full px-2.5 py-1.5 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl text-[11px] text-[#433835] focus:outline-none"
                >
                  <option value="self-care">🌿 Self-Care</option>
                  <option value="rest">🌙 Rest & Relax</option>
                  <option value="productive">☕ Productivity</option>
                  <option value="learning">📖 Learning</option>
                  <option value="movement">🚶 Movement</option>
                  <option value="creativity">🎨 Creativity</option>
                  <option value="social">💬 Social</option>
                  <option value="mindfulness">💜 Mindfulness</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-display font-semibold text-[#655B59] block">
                  Difficulty
                </label>
                <select
                  value={customDifficulty}
                  onChange={(e) => setCustomDifficulty(e.target.value as TaskDifficulty)}
                  className="w-full px-2.5 py-1.5 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl text-[11px] text-[#433835] focus:outline-none"
                >
                  <option value="tiny">Tiny Step (+5 Gold)</option>
                  <option value="small">Small Step (+10 Gold)</option>
                  <option value="growing">Growing Step (+15 Gold)</option>
                </select>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddCustom(false)}
                className="px-3 py-2 rounded-xl text-xs font-display text-[#8F817E]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!customTitle.trim()}
                className="px-3.5 py-2 rounded-xl bg-[#DDF0E3] hover:bg-[#CFE8D7] disabled:opacity-50 text-[#285E3B] text-xs font-display font-bold shadow-xs flex items-center gap-1.5 min-h-[40px]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  Add Step (
                  {customDifficulty === 'tiny'
                    ? '+5'
                    : customDifficulty === 'growing'
                    ? '+15'
                    : '+10'}{' '}
                  Gold)
                </span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
