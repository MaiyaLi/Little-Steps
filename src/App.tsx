/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState, useEffect, useCallback, useRef } from 'react';
import {
  GameState,
  ShopItem,
  EnergyLevel,
  EnvironmentType,
  PetSpecies,
  PetCareAction,
  PetData,
  PetSystemState,
  CharacterCustomization,
  PetJournalEntry,
  canEnterCafeInterior,
  Quest,
  QuestCategory,
  TaskDifficulty,
  TownEnvironmentType,
  DailyWordState,
  NpcQuest,
  CafeAppearanceSettings,
} from './types/game';
import { getPlacementValidation } from './3d/collisionSystem';
import { SHOP_ITEM_MAP, EXTERIOR_PHASES, INTERIOR_PHASES } from './data/shopCatalog';
import { getReplacementQuest, generateDailyQuests } from './data/questCatalog';
import { generateDailyCustomers } from './data/customersCatalog';
import { TOWN_NPCS } from './data/npcCatalog';
import { CARE_ACTIONS, DAILY_CARE_GOALS, getPetStage, getStageTitle, PET_ACCESSORIES } from './data/petsData';
import { isFeatureUnlocked } from './data/progressionMilestones';
import {
  loadSavedGameState,
  saveGameStateToStorage,
  createDefaultGameState,
  clearSavedGameState,
  getTodayDateString,
} from './utils/storage';
import {
  playCoinSound,
  playQuestCompleteSound,
  playPlaceSound,
  playPurchaseSound,
  playMilestoneSound,
  playPetSound,
  playCareSound,
  setMusicTrack,
  updateAudioSettings,
} from './utils/audio';

import { Navigation, NavigationTab } from './components/Navigation';
import { TodayView } from './components/TodayView';
import { MenuItem } from './data/cafeMenuData';
import { CelebrationToast, ToastMessage } from './components/CelebrationToast';
import type { FeatureIntroId } from './components/TutorialOverlay';

const TownView = lazy(() =>
  import('./components/TownView').then((m) => ({ default: m.TownView }))
);
const QuestsView = lazy(() =>
  import('./components/QuestsView').then((m) => ({ default: m.QuestsView }))
);
const CustomersView = lazy(() =>
  import('./components/CustomersView').then((m) => ({ default: m.CustomersView }))
);
const BuildView = lazy(() =>
  import('./components/BuildView').then((m) => ({ default: m.BuildView }))
);
const CafeView = lazy(() =>
  import('./components/CafeView').then((m) => ({ default: m.CafeView }))
);
const PetView = lazy(() =>
  import('./components/PetView').then((m) => ({ default: m.PetView }))
);
const CollectionView = lazy(() =>
  import('./components/CollectionView').then((m) => ({ default: m.CollectionView }))
);
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const CharacterCustomizer = lazy(() =>
  import('./components/CharacterCustomizer').then((m) => ({ default: m.CharacterCustomizer }))
);
const DailyWordView = lazy(() =>
  import('./components/DailyWordView').then((m) => ({ default: m.DailyWordView }))
);
const OnboardingView = lazy(() =>
  import('./components/OnboardingView').then((m) => ({ default: m.OnboardingView }))
);
const TutorialOverlay = lazy(() =>
  import('./components/TutorialOverlay').then((m) => ({ default: m.TutorialOverlay }))
);
const NpcDialogueModal = lazy(() =>
  import('./components/NpcDialogueModal').then((m) => ({ default: m.NpcDialogueModal }))
);

function ViewLoadingFallback() {
  return (
    <div className="flex-1 w-full h-full min-h-[240px] flex items-center justify-center bg-[#FFF9F0]">
      <div className="px-4 py-2 rounded-2xl bg-[#FFFDF7] border border-[#EAE0D0] text-xs font-display font-bold text-[#7A6B58] shadow-xs">
        Loading cozy view...
      </div>
    </div>
  );
}

const ENCOURAGING_QUOTES = [
  'Every little step counts.',
  'You did enough for today.',
  'Welcome back. Your little town is right where you left it.',
  "It's okay to take things slowly.",
  'One small step is still progress.',
  'A peaceful little step. Well done.',
];

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => loadSavedGameState());
  const [currentTab, setCurrentTab] = useState<NavigationTab>('today');
  const [hasVisitedTown, setHasVisitedTown] = useState<boolean>(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState<boolean>(false);
  const [activePlacementItem, setActivePlacementItem] = useState<ShopItem | null>(null);
  const [activePlacementRotation, setActivePlacementRotation] = useState<number>(0);
  const [activePlacementVariant, setActivePlacementVariant] = useState<string>('default');
  const [movingBackup, setMovingBackup] = useState<{
    instanceId: string;
    itemId: string;
    gridX: number;
    gridY: number;
    rotation: number;
    variant?: string;
    relocationNeeded?: boolean;
    placedAt: string;
    isExt: boolean;
  } | null>(null);
  const [cameraMode, setCameraMode] = useState<'walking' | 'aerial'>('walking');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [selectedNpcId, setSelectedNpcId] = useState<string | null>(null);
  const [showTutorial, setShowTutorial] = useState<boolean>(() => {
    return Boolean(gameState.onboardingCompleted && !gameState.tutorialCompleted);
  });
  const [activeFeatureIntro, setActiveFeatureIntro] = useState<FeatureIntroId | null>(null);

  const maybeTriggerFeatureIntro = useCallback((introId: FeatureIntroId) => {
    try {
      const key = 'LITTLE_STEPS_SEEN_INTROS';
      const raw = localStorage.getItem(key);
      const seen: string[] = raw ? JSON.parse(raw) : [];
      if (seen.includes(introId)) return;
      localStorage.setItem(key, JSON.stringify([...seen, introId]));
      setTimeout(() => {
        setActiveFeatureIntro(introId);
      }, 1500);
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    if (currentTab === 'town') {
      setHasVisitedTown(true);
    }
  }, [currentTab]);

  const soundEnabledRef = useRef(gameState.settings.soundEnabled);
  soundEnabledRef.current = gameState.settings.soundEnabled;

  // Sync background music track seamlessly with current location
  useEffect(() => {
    if (gameState.currentLocation === 'cafe_interior') {
      setMusicTrack('cafe');
    } else {
      setMusicTrack('town');
    }
  }, [gameState.currentLocation]);

  // Sync audio preferences with sound engine
  useEffect(() => {
    updateAudioSettings({
      soundEnabled: gameState.settings.soundEnabled,
      sfxVolume: gameState.settings.sfxVolume ?? 0.6,
      musicEnabled: gameState.settings.musicEnabled ?? true,
      musicVolume: gameState.settings.musicVolume ?? 0.35,
      ambientEnabled: gameState.settings.ambientEnabled ?? true,
    });
  }, [gameState.settings]);

  const handleCompleteOnboarding = useCallback(
    (data: {
      townName: string;
      customization: CharacterCustomization;
      environment: TownEnvironmentType;
    }) => {
      setGameState((prev) => ({
        ...prev,
        townName: data.townName,
        characterCustomization: data.customization,
        townEnvironment: data.environment,
        onboardingCompleted: true,
        tutorialCompleted: false,
      }));
      setShowTutorial(true);
      setCurrentTab('town');
    },
    []
  );

  const handleDismissTutorial = useCallback(() => {
    setShowTutorial(false);
    setActiveFeatureIntro(null);
    setGameState((prev) => ({
      ...prev,
      tutorialCompleted: true,
    }));
  }, []);

  // Auto-save whenever game state changes
  useEffect(() => {
    saveGameStateToStorage(gameState);
  }, [gameState]);

  // Check date rollover on app focus / interval
  useEffect(() => {
    const checkDateRollover = () => {
      const today = getTodayDateString();
      setGameState((prev) => {
        if (prev.lastQuestDate !== today) {
          return {
            ...prev,
            lastQuestDate: today,
            activeQuests: generateDailyQuests(today, prev.energyLevel),
            dailyCustomers: generateDailyCustomers(today),
            activeCustomerId: null,
            completedQuestIds: [],
          };
        }
        return prev;
      });
    };

    window.addEventListener('focus', checkDateRollover);
    const interval = setInterval(checkDateRollover, 60000);
    return () => {
      window.removeEventListener('focus', checkDateRollover);
      clearInterval(interval);
    };
  }, []);

  // Show celebratory toast notification
  const showToast = useCallback((msg: Omit<ToastMessage, 'id'>) => {
    setToast({
      ...msg,
      id: `${Date.now()}_${Math.random()}`,
    });
  }, []);

  // Helper to unlock an achievement
  const triggerAchievement = useCallback(
    (achievementId: string, title: string, subtitle: string) => {
      setGameState((prev) => {
        if (prev.achievements[achievementId]?.unlocked) return prev;
        playMilestoneSound(soundEnabledRef.current);
        showToast({
          title: `Milestone: ${title}`,
          subtitle,
          type: 'milestone',
        });
        return {
          ...prev,
          achievements: {
            ...prev.achievements,
            [achievementId]: {
              unlocked: true,
              unlockedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [showToast]
  );

  // 1. Rename Town
  const handleRenameTown = useCallback((newName: string) => {
    setGameState((prev) => ({
      ...prev,
      townName: newName,
      settings: { ...prev.settings, townName: newName },
    }));
  }, []);

  // Character Style Customization
  const handleSaveCharacterCustomization = useCallback(
    (newCustom: CharacterCustomization) => {
      setGameState((prev) => ({
        ...prev,
        characterCustomization: newCustom,
      }));
      setIsCustomizerOpen(false);
      if (currentTab === 'customizer') {
        setCurrentTab('town');
      }
      playMilestoneSound(soundEnabledRef.current);
      showToast({
        title: 'Looking Wonderful! ✨',
        subtitle: 'Your new outfit and style have been saved.',
        type: 'milestone',
      });
    },
    [showToast, currentTab]
  );

  // 2. Complete Daily Quest
  const handleCompleteQuest = useCallback(
    (questId: string) => {
      setGameState((prev) => {
        const targetQuest = prev.activeQuests.find((q) => q.id === questId);
        if (!targetQuest || targetQuest.completed) return prev;

        const newQuests = prev.activeQuests.map((q) =>
          q.id === questId ? { ...q, completed: true, completedAt: new Date().toISOString() } : q
        );

        // Companion Perk: Young (+1 Gold), Adult (+2 Gold)
        const activePet = prev.petState.activePetId
          ? prev.petState.pets.find((p) => p.id === prev.petState.activePetId)
          : null;
        const companionGoldBonus =
          activePet?.stage === 'adult' ? 2 : activePet?.stage === 'young' ? 1 : 0;

        const newGold = prev.gold + targetQuest.coinReward + companionGoldBonus;
        const newTotalQuests = prev.totalQuestsCompleted + 1;

        playCoinSound(soundEnabledRef.current);
        playQuestCompleteSound(soundEnabledRef.current);

        const randomQuote =
          ENCOURAGING_QUOTES[Math.floor(Math.random() * ENCOURAGING_QUOTES.length)];

        showToast({
          title: randomQuote,
          subtitle: `Completed "${targetQuest.title}"${
            companionGoldBonus > 0 ? ` (+${companionGoldBonus} Companion Gold)` : ''
          }`,
          coinBonus: targetQuest.coinReward + companionGoldBonus,
          type: 'quest',
        });

        // Pet XP and Growth when active companion is by your side
        let updatedPets = prev.petState.pets;
        if (activePet) {
          const newXp = activePet.careXp + 6;
          const newStage = getPetStage(newXp);
          const newHappiness = Math.min(100, activePet.happiness + 5);

          if (newStage !== activePet.stage) {
            setTimeout(() => {
              playMilestoneSound(soundEnabledRef.current);
              showToast({
                title: `${activePet.name} has grown! ✨`,
                subtitle: `Now a ${getStageTitle(activePet.species, newStage)}! Perks upgraded!`,
                type: 'milestone',
              });
            }, 800);
          }

          updatedPets = prev.petState.pets.map((p) =>
            p.id === activePet.id
              ? { ...p, careXp: newXp, stage: newStage, happiness: newHappiness }
              : p
          );
        }

        // Check if pet companion system unlocks
        let updatedPetState = {
          ...prev.petState,
          pets: updatedPets,
        };

        if (!prev.petState.unlocked && (newTotalQuests >= 3 || prev.exteriorPhase >= 2)) {
          updatedPetState.unlocked = true;
          updatedPetState.unlockedAt = new Date().toISOString();
          setTimeout(() => {
            playMilestoneSound(soundEnabledRef.current);
            showToast({
              title: 'Companion Milestone Achieved! 🐾',
              subtitle: 'You completed 3 daily steps! Adopt your first companion for free in the Pet tab.',
              type: 'milestone',
            });
          }, 1200);
        }

        setTimeout(() => {
          if (newTotalQuests === 1) {
            triggerAchievement('first_quest', 'First Step', 'You finished your very first daily quest!');
          } else if (newTotalQuests === 2) {
            maybeTriggerFeatureIntro('build');
          } else if (newTotalQuests === 3) {
            maybeTriggerFeatureIntro('pet');
          } else if (newTotalQuests === 4) {
            maybeTriggerFeatureIntro('visitors');
          } else if (newTotalQuests === 5) {
            triggerAchievement('five_quests', 'Gentle Rhythm', 'You completed 5 real-life quests!');
          } else if (newTotalQuests === 6) {
            maybeTriggerFeatureIntro('customizer');
          } else if (newTotalQuests === 10) {
            triggerAchievement('ten_quests', 'Village Pillar', '10 quests completed! Look at your 3D town grow.');
          } else if (newTotalQuests === 14) {
            maybeTriggerFeatureIntro('cafe_build');
          }
        }, 1000);

        return {
          ...prev,
          gold: newGold,
          activeQuests: newQuests,
          completedQuestIds: [...prev.completedQuestIds, questId],
          totalQuestsCompleted: newTotalQuests,
          petState: updatedPetState,
          taskHistory: {
            completedIds: [...(prev.taskHistory?.completedIds || []), questId],
            skippedIds: prev.taskHistory?.skippedIds || [],
            recentlySuggestedIds: prev.taskHistory?.recentlySuggestedIds || [],
          },
        };
      });
    },
    [showToast, triggerAchievement]
  );

  // 3. Replace Quest
  const handleReplaceQuest = useCallback(
    (questId: string) => {
      setGameState((prev) => {
        const currentQuest = prev.activeQuests.find((q) => q.id === questId);
        if (!currentQuest) return prev;

        const replacement = getReplacementQuest(currentQuest, prev.activeQuests, prev.energyLevel, prev.taskHistory);
        if (!replacement) return prev;

        showToast({
          title: 'Quest Replaced',
          subtitle: `Swapped for "${replacement.title}"`,
          type: 'info',
        });

        return {
          ...prev,
          activeQuests: prev.activeQuests.map((q) => (q.id === questId ? replacement : q)),
        };
      });
    },
    [showToast]
  );

  // 3b. Skip Quest gracefully without punishment
  const handleSkipQuest = useCallback(
    (questId: string) => {
      setGameState((prev) => {
        const questToSkip = prev.activeQuests.find((q) => q.id === questId);
        if (!questToSkip) return prev;
        const replacement = getReplacementQuest(questToSkip, prev.activeQuests, prev.energyLevel, prev.taskHistory);
        if (!replacement) return prev;

        const updatedQuests = prev.activeQuests.map((q) => (q.id === questId ? replacement : q));
        const skipped = [...(prev.taskHistory?.skippedIds || []), questId];

        return {
          ...prev,
          activeQuests: updatedQuests,
          taskHistory: {
            completedIds: prev.taskHistory?.completedIds || [],
            skippedIds: skipped,
            recentlySuggestedIds: prev.taskHistory?.recentlySuggestedIds || [],
          },
        };
      });
      showToast({
        title: 'Step Skipped',
        subtitle: 'Replaced with a fresh suggestion. No pressure at all!',
        type: 'info',
      });
    },
    [showToast]
  );

  // 3c. Select from Browse Ideas Catalog
  const handleSelectFromCatalog = useCallback(
    (template: any) => {
      const today = getTodayDateString();
      const newQuest: Quest = {
        id: `${template.id}_${today}_${Date.now()}`,
        title: template.title,
        description: template.description,
        category: template.category,
        energy: template.energy,
        difficulty: template.difficulty,
        durationMinutes: template.durationMinutes,
        coinReward: template.coinReward,
        completed: false,
      };

      setGameState((prev) => {
        // If 3 tasks already, replace the last uncompleted one; otherwise append
        const uncompletedIdx = prev.activeQuests.findIndex((q) => !q.completed);
        let updated: Quest[];
        if (uncompletedIdx >= 0 && prev.activeQuests.length >= 3) {
          updated = [...prev.activeQuests];
          updated[uncompletedIdx] = newQuest;
        } else {
          updated = [...prev.activeQuests, newQuest];
        }

        return {
          ...prev,
          activeQuests: updated,
        };
      });

      playCoinSound(soundEnabledRef.current);
      showToast({
        title: 'Step Chosen! 🌿',
        subtitle: `Added "${template.title}" to today's steps.`,
        type: 'info',
      });
    },
    [showToast]
  );

  // 3d. Add Custom Real-Life Step with difficulty
  const handleAddCustomQuest = useCallback(
    (
      title: string,
      category: QuestCategory = 'self-care',
      durationMinutes: string = '3 mins',
      difficulty: TaskDifficulty = 'small'
    ) => {
      const cleanTitle = title.trim();
      if (!cleanTitle) return;

      const reward = difficulty === 'tiny' ? 5 : difficulty === 'growing' ? 15 : 10;
      const newQuest: Quest = {
        id: `custom_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        title: cleanTitle,
        description: 'Your personalized real-life step. Take it at your own unhurried pace.',
        category,
        energy: 'low',
        difficulty,
        durationMinutes,
        coinReward: reward,
        completed: false,
        isCustom: true,
      };

      setGameState((prev) => ({
        ...prev,
        activeQuests: [...prev.activeQuests, newQuest],
        customTasks: [...(prev.customTasks || []), newQuest],
      }));

      playCoinSound(soundEnabledRef.current);
      showToast({
        title: 'Personal Step Added! 🌱',
        subtitle: `"${cleanTitle}" added (+${reward} Gold).`,
        type: 'quest',
      });
    },
    [showToast]
  );

  // 3e. NPC Quests & In-Game Activities Handlers
  const handleAcceptNpcQuest = useCallback((quest: NpcQuest) => {
    setGameState((prev) => ({
      ...prev,
      npcQuestState: {
        activeQuest: quest,
        completedQuestIds: prev.npcQuestState?.completedQuestIds || [],
        cooldowns: prev.npcQuestState?.cooldowns || {},
      },
    }));
    setSelectedNpcId(null);
    showToast({
      title: `Accepted: ${quest.title}`,
      subtitle: quest.objectiveText,
      type: 'milestone',
    });
  }, [showToast]);

  const handleCompleteNpcQuest = useCallback((questId: string, rewardGold: number) => {
    setGameState((prev) => {
      if (!prev.npcQuestState?.activeQuest || prev.npcQuestState.activeQuest.id !== questId) {
        return prev;
      }
      const cdTimestamp = Date.now() + 6 * 3600 * 1000;
      return {
        ...prev,
        gold: prev.gold + rewardGold,
        npcQuestState: {
          activeQuest: null,
          completedQuestIds: [...(prev.npcQuestState?.completedQuestIds || []), questId],
          cooldowns: {
            ...(prev.npcQuestState?.cooldowns || {}),
            [questId]: cdTimestamp,
          },
        },
      };
    });
    setSelectedNpcId(null);
    showToast({
      title: 'Activity Completed! ✨',
      subtitle: `Earned +${rewardGold} Gold! Thank you for helping our town!`,
      type: 'milestone',
    });
  }, [showToast]);

  const handleAbandonNpcQuest = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      npcQuestState: {
        activeQuest: null,
        completedQuestIds: prev.npcQuestState?.completedQuestIds || [],
        cooldowns: prev.npcQuestState?.cooldowns || {},
      },
    }));
    setSelectedNpcId(null);
    showToast({
      title: 'Activity Set Aside',
      subtitle: 'No worries at all! You can help neighbors anytime.',
      type: 'info',
    });
  }, [showToast]);

  const handleInteractQuestTarget = useCallback((targetId: string) => {
    setGameState((prev) => {
      const activeQ = prev.npcQuestState?.activeQuest;
      if (!activeQ || activeQ.status !== 'active') return prev;

      const nextCount = activeQ.currentCount + 1;
      playCareSound('feed', soundEnabledRef.current);

      if (nextCount >= activeQ.targetCount) {
        showToast({
          title: 'Activity Ready! 🌟',
          subtitle: `Return to ${activeQ.npcName} to receive your Gold reward!`,
          type: 'milestone',
        });
      } else {
        showToast({
          title: 'Activity Progress! 🍃',
          subtitle: `Completed ${nextCount}/${activeQ.targetCount}`,
          type: 'info',
        });
      }

      return {
        ...prev,
        npcQuestState: {
          ...prev.npcQuestState!,
          activeQuest: {
            ...activeQ,
            currentCount: nextCount,
          },
        },
      };
    });
  }, [showToast]);

  // 4. Energy Selection
  const handleSelectEnergy = useCallback((energy: EnergyLevel | 'all') => {
    setGameState((prev) => {
      const today = getTodayDateString();
      const anyCompleted = prev.activeQuests.some((q) => q.completed);
      let updatedQuests = prev.activeQuests;

      if (!anyCompleted) {
        updatedQuests = generateDailyQuests(today, energy);
      }

      return {
        ...prev,
        energyLevel: energy,
        activeQuests: updatedQuests,
      };
    });
  }, []);

  // 5. Customer Challenges
  const handleAcceptChallenge = useCallback((customerId: string) => {
    setGameState((prev) => ({
      ...prev,
      activeCustomerId: customerId,
      dailyCustomers: prev.dailyCustomers.map((c) =>
        c.id === customerId ? { ...c, status: 'accepted', acceptedAt: new Date().toISOString() } : c
      ),
    }));
    showToast({
      title: 'Challenge Accepted',
      subtitle: 'Take your time. Even a tiny step is meaningful.',
      type: 'info',
    });
  }, [showToast]);

  const handleDeclineChallenge = useCallback((customerId: string) => {
    setGameState((prev) => ({
      ...prev,
      activeCustomerId: prev.activeCustomerId === customerId ? null : prev.activeCustomerId,
      dailyCustomers: prev.dailyCustomers.map((c) =>
        c.id === customerId ? { ...c, status: 'declined' } : c
      ),
    }));
    showToast({
      title: 'Customer Greeted',
      subtitle: 'The customer smiled and enjoyed resting in town.',
      type: 'info',
    });
  }, [showToast]);

  const handleCompleteChallenge = useCallback((customerId: string) => {
    setGameState((prev) => {
      const cust = prev.dailyCustomers.find((c) => c.id === customerId);
      if (!cust || cust.status === 'completed') return prev;

      playCoinSound(soundEnabledRef.current);
      playQuestCompleteSound(soundEnabledRef.current);

      showToast({
        title: '“That little step counts. Thank you!”',
        subtitle: `Completed ${cust.name}'s real-life challenge`,
        coinBonus: cust.successRewardGold,
        type: 'quest',
      });

      return {
        ...prev,
        gold: prev.gold + cust.successRewardGold,
        activeCustomerId: null,
        totalCustomersHelped: prev.totalCustomersHelped + 1,
        dailyCustomers: prev.dailyCustomers.map((c) =>
          c.id === customerId
            ? { ...c, status: 'completed', completedAt: new Date().toISOString() }
            : c
        ),
      };
    });
  }, [showToast]);

  const handleMissChallenge = useCallback((customerId: string) => {
    setGameState((prev) => {
      const cust = prev.dailyCustomers.find((c) => c.id === customerId);
      if (!cust || cust.status === 'completed' || cust.status === 'missed') return prev;

      playCoinSound(soundEnabledRef.current);

      showToast({
        title: '“That’s okay. Some days are harder than others.”',
        subtitle: 'Rest reward: +5 Gold for listening to your needs',
        coinBonus: cust.consolationRewardGold,
        type: 'info',
      });

      return {
        ...prev,
        gold: prev.gold + cust.consolationRewardGold,
        activeCustomerId: null,
        dailyCustomers: prev.dailyCustomers.map((c) =>
          c.id === customerId ? { ...c, status: 'missed' } : c
        ),
      };
    });
  }, [showToast]);

  // 6. Buy Shop Item
  const handleBuyItem = useCallback(
    (item: ShopItem) => {
      setGameState((prev) => {
        if (prev.gold < item.cost) return prev;

        const isExt = item.environment === 'exterior';
        const targetInventory = isExt ? prev.inventory : prev.interiorInventory;
        const currentCount = targetInventory[item.id] || 0;

        playPurchaseSound(soundEnabledRef.current);

        showToast({
          title: 'Purchased 3D Item!',
          subtitle: `Added ${item.name} to your ${isExt ? 'town bag' : 'café bag'}.`,
          type: 'shop',
        });

        setTimeout(() => {
          triggerAchievement('first_purchase', 'Town Shopper', 'Purchased your first 3D decoration!');
        }, 800);

        if (isExt) {
          return {
            ...prev,
            gold: prev.gold - item.cost,
            inventory: { ...prev.inventory, [item.id]: currentCount + 1 },
          };
        } else {
          return {
            ...prev,
            gold: prev.gold - item.cost,
            interiorInventory: { ...prev.interiorInventory, [item.id]: currentCount + 1 },
          };
        }
      });
    },
    [showToast, triggerAchievement]
  );

  // 7. Start Placement (from Bag/Shop)
  const handleStartPlacement = useCallback((item: ShopItem, variant: string = 'default') => {
    setMovingBackup(null);
    setActivePlacementItem(item);
    setActivePlacementRotation(0);
    setActivePlacementVariant(variant || 'default');
    setCameraMode('aerial');
    // Switch to appropriate location
    if (item.environment === 'interior' && gameState.currentLocation !== 'cafe_interior') {
      setGameState((prev) => ({ ...prev, currentLocation: 'cafe_interior' }));
    } else if (item.environment === 'exterior' && gameState.currentLocation !== 'town') {
      setGameState((prev) => ({ ...prev, currentLocation: 'town' }));
    }
    setCurrentTab('town');
  }, [gameState.currentLocation]);

  const handleRotatePlacement = useCallback(() => {
    setActivePlacementRotation((prev) => (prev + 90) % 360);
  }, []);

  // 8. Confirm Placement in 3D (keeps inventory/interiorInventory as total-owned so stored items never vanish)
  const handleConfirmPlacement = useCallback(
    (gridX: number, gridY: number) => {
      if (!activePlacementItem) return;

      const isExt = activePlacementItem.environment === 'exterior';
      const isMoving = !!movingBackup;
      const instanceId = movingBackup
        ? movingBackup.instanceId
        : `placed_${activePlacementItem.id}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

      const newItem = {
        instanceId,
        itemId: activePlacementItem.id,
        gridX,
        gridY,
        rotation: activePlacementRotation,
        variant: activePlacementVariant && activePlacementVariant !== 'default' ? activePlacementVariant : undefined,
        placedAt: movingBackup ? movingBackup.placedAt : new Date().toISOString(),
      };

      setGameState((prev) => {
        playPlaceSound(soundEnabledRef.current);

        showToast({
          title: isMoving ? 'Decoration Repositioned' : 'Item Placed in 3D',
          subtitle: isMoving
            ? `Moved ${activePlacementItem.name} to its new cozy spot.`
            : `${activePlacementItem.name} sits comfortably on the ground.`,
          type: 'info',
        });

        // Total-owned count stays at least equal to total placed instances (never deducted on placement)
        const targetList = isExt ? prev.placedDecorations : prev.interiorDecorations;
        const newPlacedCount = targetList.filter((d) => d.itemId === activePlacementItem.id).length + 1;

        setTimeout(() => {
          triggerAchievement('first_placed', 'Budding Landscaper', 'Placed your first 3D decoration in town!');
        }, 800);

        if (isExt) {
          return {
            ...prev,
            inventory: {
              ...prev.inventory,
              [activePlacementItem.id]: Math.max(prev.inventory[activePlacementItem.id] || 0, newPlacedCount),
            },
            placedDecorations: [...prev.placedDecorations, newItem],
          };
        } else {
          return {
            ...prev,
            interiorInventory: {
              ...prev.interiorInventory,
              [activePlacementItem.id]: Math.max(
                prev.interiorInventory[activePlacementItem.id] || 0,
                newPlacedCount
              ),
            },
            interiorDecorations: [...prev.interiorDecorations, newItem],
          };
        }
      });

      setMovingBackup(null);
      setActivePlacementItem(null);
      setActivePlacementVariant('default');
    },
    [activePlacementItem, activePlacementRotation, activePlacementVariant, movingBackup, showToast, triggerAchievement]
  );

  // 9. Move Placed Item (Free of Gold cost)
  const handleMovePlacedItem = useCallback(
    (instanceId: string) => {
      const isExt = gameState.currentLocation === 'town';
      const targetPlaced = isExt ? gameState.placedDecorations : gameState.interiorDecorations;
      const found = targetPlaced.find((d) => d.instanceId === instanceId);
      if (!found) return;

      const shopItem = SHOP_ITEM_MAP.get(found.itemId);
      if (shopItem) {
        // Record backup so cancelling restores original position without Gold cost
        setMovingBackup({
          instanceId: found.instanceId,
          itemId: found.itemId,
          gridX: found.gridX,
          gridY: found.gridY,
          rotation: found.rotation || 0,
          variant: found.variant,
          relocationNeeded: found.relocationNeeded,
          placedAt: found.placedAt,
          isExt,
        });

        // Temporarily remove from placed list during repositioning
        setGameState((prev) => {
          if (isExt) {
            return {
              ...prev,
              placedDecorations: prev.placedDecorations.filter((d) => d.instanceId !== instanceId),
            };
          } else {
            return {
              ...prev,
              interiorDecorations: prev.interiorDecorations.filter((d) => d.instanceId !== instanceId),
            };
          }
        });

        setActivePlacementItem(shopItem);
        setActivePlacementRotation(found.rotation || 0);
        setActivePlacementVariant(found.variant || 'default');
        setCurrentTab('town');
      }
    },
    [gameState.currentLocation, gameState.placedDecorations, gameState.interiorDecorations]
  );

  // 9b. Rotate Placed Item 90 degrees in place (validated against obstacles & access paths)
  const handleRotatePlacedItem = useCallback(
    (instanceId: string) => {
      setGameState((prev) => {
        const isExt = prev.currentLocation === 'town';
        const targetPlaced = isExt ? prev.placedDecorations : prev.interiorDecorations;
        const found = targetPlaced.find((d) => d.instanceId === instanceId);
        if (!found) return prev;

        const shopItem = SHOP_ITEM_MAP.get(found.itemId);
        const nextRot = ((found.rotation || 0) + 90) % 360;
        const validation = getPlacementValidation(
          found.gridX,
          found.gridY,
          prev.currentLocation,
          prev.placedDecorations,
          prev.interiorDecorations,
          found.instanceId,
          shopItem || { id: found.itemId, width: 1, height: 1 },
          nextRot
        );

        if (!validation.valid) {
          showToast({
            title: 'Cannot Rotate Here',
            subtitle: validation.reason || 'Try moving the item to a more open spot first.',
            type: 'info',
          });
          return prev;
        }

        playPlaceSound(soundEnabledRef.current);
        const updated = targetPlaced.map((d) =>
          d.instanceId === instanceId ? { ...d, rotation: nextRot, relocationNeeded: false } : d
        );
        return isExt
          ? { ...prev, placedDecorations: updated }
          : { ...prev, interiorDecorations: updated };
      });
    },
    [showToast]
  );

  // 9c. Change finish/color variant of an already placed item
  const handleChangePlacedVariant = useCallback((instanceId: string, variant: string) => {
    setGameState((prev) => {
      const isExt = prev.currentLocation === 'town';
      const targetPlaced = isExt ? prev.placedDecorations : prev.interiorDecorations;
      const found = targetPlaced.find((d) => d.instanceId === instanceId);
      if (!found) return prev;

      playPlaceSound(soundEnabledRef.current);
      const nextVar = variant && variant !== 'default' ? variant : undefined;
      const updated = targetPlaced.map((d) =>
        d.instanceId === instanceId ? { ...d, variant: nextVar } : d
      );
      return isExt
        ? { ...prev, placedDecorations: updated }
        : { ...prev, interiorDecorations: updated };
    });
  }, []);

  // 10. Cancel Placement (Restores moved item to original position without Gold cost)
  const handleCancelPlacement = useCallback(() => {
    if (movingBackup) {
      const restored = {
        instanceId: movingBackup.instanceId,
        itemId: movingBackup.itemId,
        gridX: movingBackup.gridX,
        gridY: movingBackup.gridY,
        rotation: movingBackup.rotation,
        variant: movingBackup.variant,
        relocationNeeded: movingBackup.relocationNeeded,
        placedAt: movingBackup.placedAt,
      };

      setGameState((prev) => {
        if (movingBackup.isExt) {
          return {
            ...prev,
            placedDecorations: [...prev.placedDecorations, restored],
          };
        } else {
          return {
            ...prev,
            interiorDecorations: [...prev.interiorDecorations, restored],
          };
        }
      });

      setMovingBackup(null);
      showToast({
        title: 'Move Cancelled',
        subtitle: 'Restored decoration to its original position.',
        type: 'info',
      });
    }

    setActivePlacementItem(null);
    setActivePlacementVariant('default');
  }, [movingBackup, showToast]);

  // 10b. Store Placed Item (ensures owned count is preserved so item returns cleanly to Bag)
  const handleStorePlacedItem = useCallback(
    (instanceId: string, forcedEnv?: EnvironmentType) => {
      const isExt = forcedEnv ? forcedEnv === 'exterior' : gameState.currentLocation === 'town';

      setGameState((prev) => {
        const targetPlaced = isExt ? prev.placedDecorations : prev.interiorDecorations;
        const itemToStore = targetPlaced.find((d) => d.instanceId === instanceId);
        if (!itemToStore || itemToStore.itemId === 'town_sign') return prev;

        playPlaceSound(soundEnabledRef.current);
        const shopItem = SHOP_ITEM_MAP.get(itemToStore.itemId);
        const prevPlacedCount = targetPlaced.filter((d) => d.itemId === itemToStore.itemId).length;

        showToast({
          title: 'Stored in Bag',
          subtitle: `${shopItem?.name || 'Item'} returned to your inventory. Ready to place anytime!`,
          type: 'info',
        });

        if (isExt) {
          return {
            ...prev,
            inventory: {
              ...prev.inventory,
              [itemToStore.itemId]: Math.max(prev.inventory[itemToStore.itemId] || 0, prevPlacedCount),
            },
            placedDecorations: prev.placedDecorations.filter((d) => d.instanceId !== instanceId),
          };
        } else {
          return {
            ...prev,
            interiorInventory: {
              ...prev.interiorInventory,
              [itemToStore.itemId]: Math.max(
                prev.interiorInventory[itemToStore.itemId] || 0,
                prevPlacedCount
              ),
            },
            interiorDecorations: prev.interiorDecorations.filter((d) => d.instanceId !== instanceId),
          };
        }
      });
    },
    [gameState.currentLocation, showToast]
  );

  // Daily Word State Update & Reward Handler
  const handleUpdateDailyWordState = useCallback(
    (newState: DailyWordState, goldAwarded?: number) => {
      setGameState((prev) => {
        const newGold = goldAwarded ? prev.gold + goldAwarded : prev.gold;
        if (goldAwarded && goldAwarded > 0) {
          playCoinSound(soundEnabledRef.current);
          showToast({
            title: 'Daily Word Solved! 🎉',
            subtitle: `Earned +${goldAwarded} Gold for today's puzzle!`,
            type: 'milestone',
          });
        }
        return {
          ...prev,
          gold: newGold,
          dailyWordState: newState,
        };
      });
    },
    [showToast]
  );

  // 11. Toggle Location (Town <-> Café Interior)
  const handleToggleLocation = useCallback(() => {
    setGameState((prev) => {
      if (prev.currentLocation === 'town') {
        if (!canEnterCafeInterior(prev)) {
          showToast({
            title: 'Café Under Construction',
            subtitle: "Your café is still being built. Come back when it's ready!",
            type: 'info',
          });
          setCurrentTab('cafe');
          return prev;
        }
        return {
          ...prev,
          currentLocation: 'cafe_interior',
        };
      }
      return {
        ...prev,
        currentLocation: 'town',
      };
    });
  }, [showToast]);

  // 11b. Toggle Café Open / Closed
  const handleToggleCafeOpen = useCallback(() => {
    setGameState((prev) => {
      const nextOpen = !(prev.isCafeOpen ?? true);
      playPlaceSound(soundEnabledRef.current);
      showToast({
        title: nextOpen ? 'Café is Now Open!' : 'Café is Closed',
        subtitle: nextOpen
          ? 'Visitors are welcome to stop by, order, and relax.'
          : 'Doors are closed for quiet resting and reorganizing.',
        type: 'info',
      });
      return {
        ...prev,
        isCafeOpen: nextOpen,
      };
    });
  }, [showToast]);

  // 12. Upgrade Café Exterior (Phase 1..8)
  const handleUpgradeExterior = useCallback(() => {
    setGameState((prev) => {
      const nextPhase = prev.exteriorPhase + 1;
      const phaseInfo = EXTERIOR_PHASES.find((p) => p.phase === nextPhase);
      if (!phaseInfo || prev.gold < phaseInfo.cost) return prev;

      playMilestoneSound(soundEnabledRef.current);
      showToast({
        title: `Exterior Phase ${nextPhase} Unlocked!`,
        subtitle: phaseInfo.title,
        type: 'building',
      });

      if (nextPhase >= 8) {
        setTimeout(() => {
          triggerAchievement('coffee_shop_complete', 'Grand Opening', 'Completed all 8 phases of the signature café!');
        }, 800);
      }

      return {
        ...prev,
        gold: prev.gold - phaseInfo.cost,
        exteriorPhase: nextPhase,
      };
    });
  }, [showToast, triggerAchievement]);

  // 13. Upgrade Café Interior (Phase 1..8)
  const handleUpgradeInterior = useCallback(() => {
    setGameState((prev) => {
      const nextPhase = prev.interiorPhase + 1;
      const phaseInfo = INTERIOR_PHASES.find((p) => p.phase === nextPhase);
      if (!phaseInfo || prev.gold < phaseInfo.cost) return prev;

      playMilestoneSound(soundEnabledRef.current);
      showToast({
        title: `Interior Phase ${nextPhase} Unlocked!`,
        subtitle: phaseInfo.title,
        type: 'building',
      });

      return {
        ...prev,
        gold: prev.gold - phaseInfo.cost,
        interiorPhase: nextPhase,
      };
    });
  }, [showToast]);

  // 13b. Select Café Theme
  const handleSelectCafeTheme = useCallback(
    (themeId: string) => {
      setGameState((prev) => ({
        ...prev,
        cafeTheme: themeId,
      }));
      playPlaceSound(soundEnabledRef.current);
      showToast({
        title: 'Café Atmosphere Updated ✨',
        subtitle: 'The new aesthetic palette is now applied to your interior.',
        type: 'building',
      });
    },
    [showToast]
  );

  // 13b-2. Update Live Café Wall / Floor / Lighting Appearance
  const handleUpdateCafeAppearance = useCallback(
    (updates: Partial<CafeAppearanceSettings>) => {
      setGameState((prev) => ({
        ...prev,
        cafeAppearance: {
          wallColorId: prev.cafeAppearance?.wallColorId || 'theme_default',
          floorMaterialId: prev.cafeAppearance?.floorMaterialId || 'theme_default',
          lightingId: prev.cafeAppearance?.lightingId || 'warm_morning',
          ...updates,
        },
      }));
      playPlaceSound(soundEnabledRef.current);
      showToast({
        title: 'Café Style Updated ✨',
        subtitle: 'Applied custom finish to your café interior.',
        type: 'building',
      });
    },
    [showToast]
  );

  // 13c. Set Daily Special Recipe
  const handleSetDailySpecial = useCallback(
    (itemId: string) => {
      setGameState((prev) => ({
        ...prev,
        dailySpecialId: itemId,
      }));
      playCoinSound(soundEnabledRef.current);
      showToast({
        title: 'Featured Recipe Set! ⭐',
        subtitle: 'Patrons will give +5 bonus Gold when enjoying this dish.',
        type: 'info',
      });
    },
    [showToast]
  );

  // 13d. Serve Customer Order
  const handleServeCustomerOrder = useCallback(
    (customerId: string, orderItem: MenuItem) => {
      setGameState((prev) => {
        const isSpecial = prev.dailySpecialId === orderItem.id;
        const totalBonus = orderItem.price + (isSpecial ? 5 : 0);
        const newServedCount = (prev.totalCafeOrdersServed || 0) + 1;

        playCoinSound(soundEnabledRef.current);
        playQuestCompleteSound(soundEnabledRef.current);

        showToast({
          title: `Served ${orderItem.name}! ☕`,
          subtitle: `Earned +${totalBonus} Gold${isSpecial ? ' (Includes +5 Special Bonus!)' : ''}`,
          coinBonus: totalBonus,
          type: 'quest',
        });

        if (newServedCount === 10) {
          setTimeout(() => {
            triggerAchievement('cafe_barista_10', 'Master Barista', 'Served 10 delighted patrons in your café!');
          }, 800);
        }

        return {
          ...prev,
          gold: prev.gold + totalBonus,
          totalCafeOrdersServed: newServedCount,
        };
      });
    },
    [showToast, triggerAchievement]
  );

  // 14. Pet Companion System Handlers
  const handleUnlockPetSystem = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      petState: {
        ...prev.petState,
        unlocked: true,
        unlockedAt: new Date().toISOString(),
      },
    }));
    playMilestoneSound(soundEnabledRef.current);
    showToast({
      title: 'Companion Adoption Ready! 🐾',
      subtitle: 'You can now welcome an animal friend to Little Steps for free!',
      type: 'milestone',
    });
  }, [showToast]);

  const handleAdoptPet = useCallback(
    (species: PetSpecies, breedId: string, name: string, costGold: number) => {
      setGameState((prev) => {
        if (costGold > 0 && prev.gold < costGold) return prev;

        const adoptionEntry: PetJournalEntry = {
          id: `entry_${Date.now()}_adopt`,
          timestamp: Date.now(),
          type: 'adoption',
          title: `Welcomed ${name} Home`,
          description: `${name} joined your sanctuary and took their very first steps in town!`,
          emoji: '🏡',
        };

        const newPet: PetData = {
          id: `pet_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          species,
          breedId,
          name,
          stage: 'baby',
          careXp: 0,
          happiness: 100,
          adoptedAt: new Date().toISOString(),
          lastCareTimestamps: {},
          journalEntries: [adoptionEntry],
        };

        playPetSound(soundEnabledRef.current);
        showToast({
          title: `Welcome, ${name}! 🐾`,
          subtitle: `Your new companion is now exploring town!`,
          type: 'milestone',
        });

        return {
          ...prev,
          gold: Math.max(0, prev.gold - costGold),
          petState: {
            ...prev.petState,
            activePetId: newPet.id,
            pets: [...prev.petState.pets, newPet],
          },
        };
      });
    },
    [showToast]
  );

  const handleSwitchActivePet = useCallback(
    (petId: string) => {
      setGameState((prev) => {
        const pet = prev.petState.pets.find((p) => p.id === petId);
        if (pet) {
          playPetSound(soundEnabledRef.current);
          showToast({
            title: `${pet.name} is now by your side!`,
            subtitle: 'Active companion updated.',
            type: 'info',
          });
        }
        return {
          ...prev,
          petState: {
            ...prev.petState,
            activePetId: petId,
          },
        };
      });
    },
    [showToast]
  );

  const handleRenamePet = useCallback(
    (petId: string, newName: string) => {
      setGameState((prev) => ({
        ...prev,
        petState: {
          ...prev.petState,
          pets: prev.petState.pets.map((p) => (p.id === petId ? { ...p, name: newName } : p)),
        },
      }));
      showToast({
        title: 'Companion Renamed',
        subtitle: `Name updated to "${newName}".`,
        type: 'info',
      });
    },
    [showToast]
  );

  // Daily Care Claim (Once per calendar day, awards Gold and Care XP)
  const handleClaimDailyPetCare = useCallback(
    (action: PetCareAction) => {
      const today = getTodayDateString();
      const claimKey = `${today}_${action}`;

      setGameState((prev) => {
        if (prev.petState.dailyCareClaimed?.[claimKey]) return prev;

        const activePet =
          prev.petState.pets.find((p) => p.id === prev.petState.activePetId) ||
          prev.petState.pets[0];
        if (!activePet) return prev;

        const goal = DAILY_CARE_GOALS.find((g) => g.action === action);
        const rewardGold = goal?.rewardGold || 5;
        const addXp = goal?.careXp || 15;

        const newXp = activePet.careXp + addXp;
        const newStage = getPetStage(newXp);
        const newHappiness = Math.min(100, activePet.happiness + 20);

        playCoinSound(soundEnabledRef.current);

        showToast({
          title: `${goal?.title || 'Daily Care'} Completed! ✨`,
          subtitle: `Earned +${rewardGold} Gold & +${addXp} Care XP for ${activePet.name}.`,
          type: 'milestone',
        });

        const newEntries: PetJournalEntry[] = [...(activePet.journalEntries || [])];

        newEntries.push({
          id: `entry_${Date.now()}_care`,
          timestamp: Date.now(),
          type: 'care',
          title: goal?.title || 'Daily Care',
          description: `Gave warm attention and love to ${activePet.name}.`,
          emoji: goal?.emoji || '✨',
          goldAwarded: rewardGold,
          xpAwarded: addXp,
        });

        if (newStage !== activePet.stage) {
          setTimeout(() => {
            playMilestoneSound(soundEnabledRef.current);
            showToast({
              title: `${activePet.name} has grown! ✨`,
              subtitle: `Now a ${getStageTitle(activePet.species, newStage)}!`,
              type: 'milestone',
            });
          }, 600);

          newEntries.push({
            id: `entry_${Date.now()}_growth`,
            timestamp: Date.now() + 1,
            type: 'growth',
            title: `${activePet.name} Grew to ${newStage}!`,
            description: `Through consistent real-life steps and mindful care, ${activePet.name} blossomed into a ${newStage} companion!`,
            emoji: '🌟',
            xpAwarded: addXp,
          });
        }

        return {
          ...prev,
          gold: prev.gold + rewardGold,
          petState: {
            ...prev.petState,
            dailyCareClaimed: {
              ...(prev.petState.dailyCareClaimed || {}),
              [claimKey]: new Date().toISOString(),
            },
            pets: prev.petState.pets.map((p) =>
              p.id === activePet.id
                ? {
                    ...p,
                    careXp: newXp,
                    stage: newStage,
                    happiness: newHappiness,
                    lastCareTimestamps: {
                      ...p.lastCareTimestamps,
                      [action]: Date.now(),
                    },
                    journalEntries: newEntries,
                  }
                : p
            ),
          },
        };
      });
    },
    [showToast]
  );

  // Pure Affection Petting (0 Gold and 0 XP, gentle reaction & sound)
  const handlePetAffection = useCallback(() => {
    const now = Date.now();
    const lastPet = gameState.petState.lastPettingTimestamp || 0;
    if (now - lastPet < 1200) {
      return; // Gentle debounce
    }

    const activePet =
      gameState.petState.pets.find((p) => p.id === gameState.petState.activePetId) ||
      gameState.petState.pets[0];

    playPetSound(soundEnabledRef.current);

    setGameState((prev) => {
      const targetPet =
        prev.petState.pets.find((p) => p.id === prev.petState.activePetId) ||
        prev.petState.pets[0];

      let updatedPets = prev.petState.pets;
      if (targetPet) {
        // Record affection in journal if at least 15 minutes since last recorded cuddle
        const affectionEntries = (targetPet.journalEntries || []).filter((e) => e.type === 'affection');
        const lastCuddleEntry = affectionEntries.length > 0 ? affectionEntries[affectionEntries.length - 1] : undefined;
        const lastTime = lastCuddleEntry ? (typeof lastCuddleEntry.timestamp === 'number' ? lastCuddleEntry.timestamp : new Date(lastCuddleEntry.timestamp).getTime()) : 0;
        const shouldLogJournal = !lastCuddleEntry || now - lastTime > 15 * 60 * 1000;

        if (shouldLogJournal) {
          const cuddleEntry: PetJournalEntry = {
            id: `entry_${now}_cuddle`,
            timestamp: now,
            type: 'affection',
            title: 'Comfort Cuddle',
            description: `Shared a quiet, peaceful hug with ${targetPet.name}.`,
            emoji: '💕',
          };
          updatedPets = prev.petState.pets.map((p) =>
            p.id === targetPet.id
              ? { ...p, journalEntries: [...(p.journalEntries || []), cuddleEntry] }
              : p
          );
        }
      }

      return {
        ...prev,
        petState: {
          ...prev.petState,
          lastPettingTimestamp: now,
          pets: updatedPets,
        },
      };
    });

    showToast({
      title: activePet ? `${activePet.name} cuddles close 💕` : 'Affection shared 💕',
      subtitle: 'Pure love and comfort (no pressure, no currency)',
      type: 'info',
    });
  }, [gameState.petState, showToast]);

  // Legacy fallback for care actions
  const handleCareAction = useCallback(
    (petId: string, action: PetCareAction) => {
      handleClaimDailyPetCare(action);
    },
    [handleClaimDailyPetCare]
  );

  const handleEquipAccessory = useCallback((petId: string, accessoryId: string | undefined) => {
    setGameState((prev) => {
      const pet = prev.petState.pets.find((p) => p.id === petId);
      let updatedEntries = pet?.journalEntries || [];
      if (pet && accessoryId) {
        const acc = PET_ACCESSORIES.find((a) => a.id === accessoryId);
        updatedEntries = [
          ...updatedEntries,
          {
            id: `entry_${Date.now()}_acc`,
            timestamp: Date.now(),
            type: 'accessory' as const,
            title: `Wore ${acc?.name || 'Accessory'}`,
            description: `${pet.name} put on the ${acc?.name || 'cute accessory'}. Looking adorable!`,
            emoji: '🎀',
          },
        ];
      }

      return {
        ...prev,
        petState: {
          ...prev.petState,
          pets: prev.petState.pets.map((p) =>
            p.id === petId ? { ...p, accessoryId, journalEntries: updatedEntries } : p
          ),
        },
      };
    });
  }, []);

  const handleBuyAccessory = useCallback(
    (accessoryId: string, cost: number) => {
      setGameState((prev) => {
        if (prev.gold < cost || prev.petState.unlockedAccessories.includes(accessoryId)) return prev;

        playPurchaseSound(soundEnabledRef.current);
        showToast({
          title: 'Accessory Unlocked!',
          subtitle: 'Ready to wear in your pet wardrobe.',
          type: 'shop',
        });

        return {
          ...prev,
          gold: prev.gold - cost,
          petState: {
            ...prev.petState,
            unlockedAccessories: [...prev.petState.unlockedAccessories, accessoryId],
          },
        };
      });
    },
    [showToast]
  );

  const handleCustomizePetHome = useCallback(
    (updates: Partial<PetSystemState['home']>, cost: number) => {
      setGameState((prev) => ({
        ...prev,
        gold: Math.max(0, prev.gold - cost),
        petState: {
          ...prev.petState,
          home: {
            ...prev.petState.home,
            ...updates,
          },
        },
      }));
      showToast({
        title: 'Pet Station Updated!',
        subtitle: 'Updated your companion home in the 3D town.',
        type: 'building',
      });
    },
    [showToast]
  );

  // 15. Reset Game
  const handleResetProgress = useCallback(() => {
    clearSavedGameState();
    const fresh = createDefaultGameState();
    setGameState(fresh);
    saveGameStateToStorage(fresh);
    setCurrentTab('town');
    showToast({
      title: 'Town Reset',
      subtitle: 'Welcome to your fresh starting Little Meadow.',
      type: 'info',
    });
  }, [showToast]);

  const todayDate = getTodayDateString();
  const uncompletedQuestsCount = gameState.activeQuests.filter((q) => !q.completed).length;
  const availableCustomersCount = gameState.dailyCustomers.filter(
    (c) => c.status === 'available' || c.status === 'accepted'
  ).length;

  const buildUnlocked = isFeatureUnlocked('build', gameState);
  const petUnlocked = isFeatureUnlocked('pet', gameState);
  const cafeUnlocked = isFeatureUnlocked('cafe_build', gameState);

  const petNeedsCare = Boolean(
    petUnlocked &&
      gameState.petState.pets.length > 0 &&
      DAILY_CARE_GOALS.some((g) => !gameState.petState.dailyCareClaimed?.[`${todayDate}_${g.action}`])
  );

  // First-Time Town Creation Onboarding (Existing/returning players with saved data bypass this)
  if (gameState.onboardingCompleted === false) {
    return (
      <Suspense fallback={<ViewLoadingFallback />}>
        <OnboardingView onComplete={handleCompleteOnboarding} />
      </Suspense>
    );
  }

  return (
    <div
      className={`h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col bg-[#FFF9F0] text-[#655B59] font-sans ${
        gameState.settings.reducedMotion ? 'motion-reduce' : ''
      }`}
    >
      {/* Toast Banner */}
      <CelebrationToast toast={toast} onDismiss={() => setToast(null)} />

      {/* Interactive First-Time Tutorial & Progressive Feature Introductions */}
      {(showTutorial || activeFeatureIntro) && (
        <Suspense fallback={null}>
          <TutorialOverlay
            featureIntro={showTutorial ? null : activeFeatureIntro}
            onDismiss={handleDismissTutorial}
            onNavigateTab={(tab) => {
              setCurrentTab(tab as NavigationTab);
              handleDismissTutorial();
            }}
          />
        </Suspense>
      )}

      {/* Top / Bottom Navigation */}
      <Navigation
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          if (activePlacementItem && tab !== 'town') {
            handleCancelPlacement();
          }
        }}
        uncompletedQuestsCount={uncompletedQuestsCount}
        gold={gameState.gold}
        townName={gameState.townName}
        petUnlocked={petUnlocked}
        petNeedsCare={petNeedsCare}
        cafeUnlocked={cafeUnlocked}
        buildUnlocked={buildUnlocked}
      />

      {/* Main Interactive Screen */}
      <main
        className={`flex-1 flex flex-col min-h-0 ${
          currentTab === 'town' || currentTab === 'build'
            ? 'overflow-hidden p-0 md:p-2 pb-14 md:pb-2'
            : 'overflow-y-auto touch-pan-y overscroll-y-contain pb-28 md:pb-8 pt-1 md:pt-2 px-2 sm:px-4'
        }`}
      >
        {/* Dedicated 3D Town View (kept mounted once visited, paused via isActive when hidden) */}
        {(hasVisitedTown || currentTab === 'town') && (
          <div className={currentTab === 'town' ? 'relative w-full h-full overflow-hidden' : 'hidden'}>
            <Suspense fallback={<ViewLoadingFallback />}>
              <TownView
                isActive={currentTab === 'town'}
                graphicsQuality={gameState.settings.graphicsQuality}
                townName={gameState.townName}
                gold={gameState.gold}
                currentLocation={gameState.currentLocation}
                exteriorPhase={gameState.exteriorPhase}
                interiorPhase={gameState.interiorPhase}
                isCafeOpen={gameState.isCafeOpen ?? true}
                onToggleCafeOpen={handleToggleCafeOpen}
                placedDecorations={gameState.placedDecorations}
                interiorDecorations={gameState.interiorDecorations}
                inventory={gameState.inventory}
                interiorInventory={gameState.interiorInventory}
                dailyCustomers={
                  isFeatureUnlocked('visitors', gameState)
                    ? (gameState.totalQuestsCompleted < 8 ? gameState.dailyCustomers.slice(0, 1) : gameState.dailyCustomers)
                    : []
                }
                petState={gameState.petState}
                characterCustomization={gameState.characterCustomization}
                cameraMode={cameraMode}
                onCameraModeChange={setCameraMode}
                onOpenCustomizer={() => setIsCustomizerOpen(true)}
                onRenameTown={handleRenameTown}
                onPlaceItem={handleConfirmPlacement}
                onMoveItem={handleMovePlacedItem}
                onStoreItem={handleStorePlacedItem}
                onRotateItem={handleRotatePlacedItem}
                onChangePlacedVariant={handleChangePlacedVariant}
                onToggleLocation={handleToggleLocation}
                onNavigate={(tab) => setCurrentTab(tab)}
                onPetAffection={handlePetAffection}
                onSelectCustomer={(id) => {
                  setCurrentTab('customers');
                }}
                activePlacementItem={activePlacementItem}
                activePlacementRotation={activePlacementRotation}
                activePlacementVariant={activePlacementVariant}
                onChangePlacementVariant={setActivePlacementVariant}
                movingInstanceId={movingBackup?.instanceId ?? null}
                onRotatePlacement={handleRotatePlacement}
                onCancelPlacement={handleCancelPlacement}
                cafeTheme={gameState.cafeTheme}
                cafeAppearance={gameState.cafeAppearance}
                dailySpecialId={gameState.dailySpecialId}
                onServeCustomerOrder={handleServeCustomerOrder}
                townEnvironment={gameState.townEnvironment}
                npcQuestState={gameState.npcQuestState}
                onInteractNpc={(id) => setSelectedNpcId(id)}
                onInteractQuestTarget={handleInteractQuestTarget}
              />
            </Suspense>
          </div>
        )}

        {/* Dedicated Furniture & Building Catalog (Completely separated from 3D Town view) */}
        {currentTab === 'build' && (
          <div className="relative w-full h-full flex flex-col min-h-0 bg-[#FFFDF7] p-0 sm:p-2 rounded-none md:rounded-3xl border-0 md:border border-[#EFE4D6] overflow-hidden">
            <Suspense fallback={<ViewLoadingFallback />}>
              <BuildView
                graphicsQuality={gameState.settings.graphicsQuality}
                gold={gameState.gold}
                daysPlayedCount={gameState.daysPlayedCount}
                currentLocation={gameState.currentLocation}
                inventory={gameState.inventory}
                interiorInventory={gameState.interiorInventory}
                placedDecorations={gameState.placedDecorations}
                interiorDecorations={gameState.interiorDecorations}
                activePlacementItem={activePlacementItem}
                activePlacementRotation={activePlacementRotation}
                activePlacementVariant={activePlacementVariant}
                onChangePlacementVariant={setActivePlacementVariant}
                selectedPlacedItem={null}
                cafeUnlocked={cafeUnlocked}
                petUnlocked={petUnlocked}
                exteriorPhase={gameState.exteriorPhase}
                onBuyItem={handleBuyItem}
                onStartPlacement={handleStartPlacement}
                onRotatePlacement={handleRotatePlacement}
                onCancelPlacement={handleCancelPlacement}
                onMovePlacedItem={handleMovePlacedItem}
                onStorePlacedItem={handleStorePlacedItem}
                onToggleLocation={handleToggleLocation}
                onClose={() => setCurrentTab('town')}
              />
            </Suspense>
          </div>
        )}

        {currentTab === 'today' && (
          <TodayView
            gameState={gameState}
            quests={gameState.activeQuests}
            todayDate={todayDate}
            onCompleteQuest={handleCompleteQuest}
            onReplaceQuest={handleReplaceQuest}
            onSkipQuest={handleSkipQuest}
            onAddCustomQuest={handleAddCustomQuest}
            onSelectFromCatalog={handleSelectFromCatalog}
            onClaimDailyPetCare={handleClaimDailyPetCare}
            onPetAffection={handlePetAffection}
            onNavigateTab={(tab) => setCurrentTab(tab as NavigationTab)}
          />
        )}

        {currentTab === 'pet' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <PetView
              graphicsQuality={gameState.settings.graphicsQuality}
              petState={gameState.petState}
              gold={gameState.gold}
              totalQuestsCompleted={gameState.totalQuestsCompleted}
              exteriorPhase={gameState.exteriorPhase}
              soundEnabled={gameState.settings.soundEnabled}
              todayDate={todayDate}
              onAdoptPet={handleAdoptPet}
              onSwitchActivePet={handleSwitchActivePet}
              onRenamePet={handleRenamePet}
              onCareAction={handleCareAction}
              onClaimDailyPetCare={handleClaimDailyPetCare}
              onPetAffection={handlePetAffection}
              onEquipAccessory={handleEquipAccessory}
              onBuyAccessory={handleBuyAccessory}
              onCustomizeHome={handleCustomizePetHome}
              onUnlockPetSystem={handleUnlockPetSystem}
            />
          </Suspense>
        )}

        {currentTab === 'quests' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <QuestsView
              quests={gameState.activeQuests}
              energyLevel={gameState.energyLevel}
              onSelectEnergy={handleSelectEnergy}
              onCompleteQuest={handleCompleteQuest}
              onReplaceQuest={handleReplaceQuest}
            />
          </Suspense>
        )}

        {currentTab === 'customers' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <CustomersView
              customers={gameState.dailyCustomers}
              activeCustomerId={gameState.activeCustomerId}
              onAcceptChallenge={handleAcceptChallenge}
              onDeclineChallenge={handleDeclineChallenge}
              onCompleteChallenge={handleCompleteChallenge}
              onMissChallenge={handleMissChallenge}
            />
          </Suspense>
        )}

        {currentTab === 'cafe' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <CafeView
              currentLocation={gameState.currentLocation}
              exteriorPhase={gameState.exteriorPhase}
              interiorPhase={gameState.interiorPhase}
              isCafeOpen={gameState.isCafeOpen ?? true}
              onToggleCafeOpen={handleToggleCafeOpen}
              gold={gameState.gold}
              onUpgradeExterior={handleUpgradeExterior}
              onUpgradeInterior={handleUpgradeInterior}
              onToggleLocation={handleToggleLocation}
              cafeTheme={gameState.cafeTheme}
              onSelectCafeTheme={handleSelectCafeTheme}
              cafeAppearance={gameState.cafeAppearance}
              onUpdateCafeAppearance={handleUpdateCafeAppearance}
              dailySpecialId={gameState.dailySpecialId}
              onSetDailySpecial={handleSetDailySpecial}
              totalCafeOrdersServed={gameState.totalCafeOrdersServed}
            />
          </Suspense>
        )}

        {currentTab === 'collection' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <CollectionView
              inventory={gameState.inventory}
              interiorInventory={gameState.interiorInventory}
              placedDecorations={gameState.placedDecorations}
              interiorDecorations={gameState.interiorDecorations}
              onStartPlacement={handleStartPlacement}
              onStoreItem={handleStorePlacedItem}
              onNavigate={(tab) => setCurrentTab(tab)}
            />
          </Suspense>
        )}

        {currentTab === 'word_puzzle' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <DailyWordView
              todayDate={todayDate}
              gold={gameState.gold}
              dailyWordState={gameState.dailyWordState}
              soundEnabled={gameState.settings.soundEnabled}
              onUpdateState={handleUpdateDailyWordState}
              onClose={() => setCurrentTab('today')}
            />
          </Suspense>
        )}

        {currentTab === 'settings' && (
          <Suspense fallback={<ViewLoadingFallback />}>
            <SettingsView
              settings={gameState.settings}
              townName={gameState.townName}
              townEnvironment={gameState.townEnvironment}
              lastSavedAt={gameState.lastSavedAt}
              achievements={gameState.achievements}
              onUpdateSettings={(newSettings) =>
                setGameState((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, ...newSettings },
                }))
              }
              onRenameTown={handleRenameTown}
              onChangeEnvironment={(env) =>
                setGameState((prev) => ({
                  ...prev,
                  townEnvironment: env,
                }))
              }
              onResetProgress={handleResetProgress}
              onOpenCustomizer={() => setIsCustomizerOpen(true)}
              onReplayTutorial={() => setShowTutorial(true)}
            />
          </Suspense>
        )}
      </main>

      {/* Character Customization / Dressing Room Studio */}
      {(isCustomizerOpen || currentTab === 'customizer') && (
        <Suspense fallback={<ViewLoadingFallback />}>
          <CharacterCustomizer
            graphicsQuality={gameState.settings.graphicsQuality}
            initialCustomization={gameState.characterCustomization}
            onSave={handleSaveCharacterCustomization}
            onClose={() => {
              setIsCustomizerOpen(false);
              if (currentTab === 'customizer') {
                setCurrentTab('town');
              }
            }}
          />
        </Suspense>
      )}

      {/* NPC Dialogue & Activity Modal */}
      {selectedNpcId && (
        (() => {
          const npc = TOWN_NPCS.find((n) => n.id === selectedNpcId);
          if (!npc) return null;
          return (
            <Suspense fallback={null}>
              <NpcDialogueModal
                npc={npc}
                questState={
                  gameState.npcQuestState || {
                    activeQuest: null,
                    completedQuestIds: [],
                    cooldowns: {},
                  }
                }
                soundEnabled={gameState.settings.soundEnabled}
                onClose={() => setSelectedNpcId(null)}
                onAcceptQuest={handleAcceptNpcQuest}
                onCompleteQuest={handleCompleteNpcQuest}
                onAbandonQuest={handleAbandonNpcQuest}
              />
            </Suspense>
          );
        })()
      )}
    </div>
  );
}
