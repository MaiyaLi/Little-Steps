/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  GameState,
  PlacedDecoration,
  PetSystemState,
  CharacterCustomization,
  DailyWordState,
  NpcQuestState,
  TaskHistoryState,
  Quest,
} from '../types/game';
import { generateDailyQuests } from '../data/questCatalog';
import { generateDailyCustomers } from '../data/customersCatalog';
import { detectDefaultGraphicsQuality, normalizeGraphicsQuality } from './graphicsQuality';

const STORAGE_KEY = 'LITTLE_STEPS_COZY_TOWN_V2';
const LEGACY_STORAGE_KEY = 'LITTLE_STEPS_COZY_TOWN_V1';

export function createDefaultCharacterCustomization(): CharacterCustomization {
  return {
    gender: 'feminine',
    outfitType: 'separates',
    hairStyle: 'short_bob',
    hairColor: 'soft_brown',
    skinTone: 'peach',
    eyeColor: 'dark_cocoa',
    expression: 'gentle_smile',
    topStyle: 'sweater',
    topColor: 'cream',
    bottomStyle: 'pleated_skirt',
    bottomColor: 'denim',
    dressStyle: 'none',
    shoeStyle: 'sneakers',
    shoeColor: 'white',
    accessory: 'hair_bow',
  };
}

export function createDefaultPetState(unlocked: boolean = false): PetSystemState {
  return {
    unlocked,
    activePetId: null,
    pets: [],
    home: {
      bedStyle: 'basket',
      bowlColor: 'cream',
      favoriteToy: 'ball',
    },
    unlockedAccessories: ['bell_collar'],
    dailyCareClaimed: {},
    lastPettingTimestamp: 0,
  };
}


export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createInitialTownDecorations(): PlacedDecoration[] {
  const now = new Date().toISOString();
  return [
    {
      instanceId: 'starter_sign_1',
      itemId: 'town_sign', // landmark
      gridX: 8,
      gridY: 7,
      rotation: 0,
      placedAt: now,
    },
    {
      instanceId: 'starter_path_1',
      itemId: 'pathway_tile',
      gridX: 9,
      gridY: 8,
      rotation: 0,
      placedAt: now,
    },
    {
      instanceId: 'starter_path_2',
      itemId: 'pathway_tile',
      gridX: 10,
      gridY: 8,
      rotation: 0,
      placedAt: now,
    },
    {
      instanceId: 'starter_path_3',
      itemId: 'pathway_tile',
      gridX: 11,
      gridY: 8,
      rotation: 0,
      placedAt: now,
    },
    {
      instanceId: 'starter_tree_1',
      itemId: 'small_tree',
      gridX: 13,
      gridY: 10,
      rotation: 0,
      placedAt: now,
    },
    {
      instanceId: 'starter_flowers_1',
      itemId: 'garden_flowers',
      gridX: 8,
      gridY: 9,
      rotation: 0,
      placedAt: now,
    },
  ];
}

export function createInitialInteriorDecorations(): PlacedDecoration[] {
  const now = new Date().toISOString();
  return [
    {
      instanceId: 'starter_int_table_1',
      itemId: 'cafe_wood_table',
      gridX: 3,
      gridY: 3,
      rotation: 0,
      placedAt: now,
    },
    {
      instanceId: 'starter_int_chair_1',
      itemId: 'cafe_wood_chair',
      gridX: 2,
      gridY: 3,
      rotation: 90,
      placedAt: now,
    },
    {
      instanceId: 'starter_int_chair_2',
      itemId: 'cafe_wood_chair',
      gridX: 3,
      gridY: 2,
      rotation: 0,
      placedAt: now,
    },
  ];
}

export function createDefaultGameState(): GameState {
  const today = getTodayDateString();

  return {
    version: 3,
    townName: 'Little Meadow',
    gold: 0,
    currentLocation: 'town',
    lastQuestDate: today,
    activeQuests: generateDailyQuests(today, 'all'),
    completedQuestIds: [],
    totalQuestsCompleted: 0,
    onboardingCompleted: false,
    tutorialCompleted: false,
    townEnvironment: 'meadow',

    // Exterior
    exteriorPhase: 1,
    inventory: {
      pathway_tile: 3,
      small_tree: 1,
      garden_flowers: 1,
      flower_pot: 0,
      wooden_bench: 0,
      street_lamp: 0,
      wooden_fence: 0,
      garden_pond: 0,
    },
    placedDecorations: createInitialTownDecorations(),

    // Interior
    interiorPhase: 1,
    interiorInventory: {
      cafe_wood_table: 1,
      cafe_wood_chair: 2,
    },
    interiorDecorations: createInitialInteriorDecorations(),

    // Café Operations
    isCafeOpen: false,
    cafeTheme: 'wooden',
    cafeAppearance: {
      wallColorId: 'theme_default',
      floorMaterialId: 'theme_default',
      lightingId: 'warm_daylight',
    },
    dailySpecialId: 'special_autumn_maple',
    totalCafeOrdersServed: 0,

    // Customers
    dailyCustomers: generateDailyCustomers(today),
    activeCustomerId: null,
    totalCustomersHelped: 0,

    // Distinct Calendar Days Visited Progression
    daysPlayedCount: 1,
    firstPlayedDate: today,
    visitedDates: [today],
    lastVisitedDate: today,

    // Progression Milestones
    unlockedMilestones: [],

    // Pets System
    petState: createDefaultPetState(false),

    // Player Character Customization
    characterCustomization: createDefaultCharacterCustomization(),

    // NPC Quests & In-Game Activities
    npcQuestState: {
      activeQuest: null,
      completedQuestIds: [],
      cooldowns: {},
    },

    // Task History & Custom Tasks
    taskHistory: {
      completedIds: [],
      skippedIds: [],
      recentlySuggestedIds: [],
    },
    customTasks: [],

    energyLevel: 'all',
    achievements: {},
    settings: {
      townName: 'Little Meadow',
      soundEnabled: true,
      sfxVolume: 0.6,
      musicEnabled: true,
      musicVolume: 0.35,
      ambientEnabled: true,
      reducedMotion: false,
      graphicsQuality: detectDefaultGraphicsQuality(),
    },
    lastSavedAt: new Date().toISOString(),
  };
}

export function loadSavedGameState(): GameState {
  if (typeof window === 'undefined') return createDefaultGameState();

  try {
    // 1. Try reading V2 schema
    let raw = localStorage.getItem(STORAGE_KEY);
    let isLegacy = false;

    // 2. If V2 missing, try reading legacy V1
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
      isLegacy = true;
    }

    if (!raw) return createDefaultGameState();

    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const today = getTodayDateString();

    // Map old 3-stage café to 8-phase exterior
    let exteriorPhase = 1;
    if (typeof parsed.exteriorPhase === 'number') {
      exteriorPhase = Math.max(1, Math.min(8, parsed.exteriorPhase));
    } else if (typeof parsed.coffeeShopStage === 'number') {
      // Legacy mapping
      const stage = parsed.coffeeShopStage;
      if (stage === 1) exteriorPhase = 2;
      else if (stage === 2) exteriorPhase = 4;
      else if (stage >= 3) exteriorPhase = 8;
      else exteriorPhase = 1;
    }

    // Preserve coins as gold
    const gold = typeof parsed.gold === 'number'
      ? parsed.gold
      : typeof parsed.coins === 'number'
      ? parsed.coins
      : 0;

    const townName = (parsed.townName as string) || 'Little Meadow';
    const lastDate = (parsed.lastQuestDate as string) || today;
    const isNewDay = lastDate !== today;

    // Quests
    let activeQuests = Array.isArray(parsed.activeQuests) && !isNewDay
      ? parsed.activeQuests
      : generateDailyQuests(today, (parsed.energyLevel as any) || 'all');

    let completedQuestIds = isNewDay
      ? []
      : Array.isArray(parsed.completedQuestIds)
      ? (parsed.completedQuestIds as string[])
      : [];

    // Daily Customers
    let dailyCustomers = Array.isArray(parsed.dailyCustomers) && !isNewDay
      ? (parsed.dailyCustomers as any[])
      : generateDailyCustomers(today);

    const savedVersion = typeof parsed.version === 'number' ? parsed.version : 1;
    const needsExpansionMigration = savedVersion < 3;

    // Exterior decorations (shift v1/v2 16x12 grid coords by (+4, +3) onto 24x18 so world coords match seamlessly)
    const rawPlacedDecorations: PlacedDecoration[] = Array.isArray(parsed.placedDecorations)
      ? (parsed.placedDecorations as PlacedDecoration[])
      : createInitialTownDecorations();

    const placedDecorations = rawPlacedDecorations.map((item) => {
      if (!needsExpansionMigration || !Array.isArray(parsed.placedDecorations)) {
        return item;
      }
      return {
        ...item,
        gridX: Math.max(0, Math.min(23, item.gridX + 4)),
        gridY: Math.max(0, Math.min(17, item.gridY + 3)),
      };
    });

    // Interior decorations & inventory (shift v1/v2 5x5 grid coords by (+2, +1) onto 9x7)
    const rawInteriorDecs: PlacedDecoration[] = Array.isArray(parsed.interiorDecorations)
      ? (parsed.interiorDecorations as PlacedDecoration[])
      : createInitialInteriorDecorations();

    const interiorDecorations = rawInteriorDecs.map((item: PlacedDecoration) => {
      let updated = { ...item };
      // Safe legacy starter adjustment before grid shift
      if (updated.instanceId === 'starter_int_table_1' && updated.gridX === 2 && updated.gridY === 2) {
        updated = { ...updated, gridX: 1, gridY: 2 };
      } else if (updated.instanceId === 'starter_int_chair_1' && updated.gridX === 1 && updated.gridY === 2) {
        updated = { ...updated, gridX: 0, gridY: 2, rotation: 90 };
      } else if (updated.instanceId === 'starter_int_chair_2' && updated.gridX === 3 && updated.gridY === 2) {
        updated = { ...updated, gridX: 1, gridY: 1, rotation: 0 };
      }

      if (needsExpansionMigration && Array.isArray(parsed.interiorDecorations)) {
        updated = {
          ...updated,
          gridX: Math.max(0, Math.min(8, updated.gridX + 2)),
          gridY: Math.max(0, Math.min(6, updated.gridY + 1)),
        };
      }

      // Non-destructively flag any item overlapping the counter zone (col 6, rows 1..2) or doorway (col 4, row 6)
      const overlapsCounter = updated.gridX === 6 && (updated.gridY === 1 || updated.gridY === 2);
      const overlapsDoor = updated.gridX === 4 && updated.gridY === 6;
      if (overlapsCounter || overlapsDoor) {
        updated.relocationNeeded = true;
      }

      return updated;
    });

    const interiorInventory = (parsed.interiorInventory as Record<string, number>) || {
      cafe_wood_table: 1,
      cafe_wood_chair: 2,
    };

    const state: GameState = {
      version: 3,
      townName,
      gold,
      currentLocation:
        (parsed.currentLocation as any) === 'cafe_interior' && exteriorPhase >= 8
          ? 'cafe_interior'
          : 'town',
      lastQuestDate: today,
      activeQuests,
      completedQuestIds,
      totalQuestsCompleted: typeof parsed.totalQuestsCompleted === 'number' ? parsed.totalQuestsCompleted : 0,

      // Distinct calendar days visited
      ...(() => {
        let visited: string[] = [];
        if (Array.isArray(parsed.visitedDates)) {
          visited = [...(parsed.visitedDates as string[])];
        } else {
          // Legacy migration
          visited = [today];
          if (parsed.lastQuestDate && typeof parsed.lastQuestDate === 'string' && parsed.lastQuestDate !== today) {
            visited.unshift(parsed.lastQuestDate);
          }
        }
        if (!visited.includes(today)) {
          visited.push(today);
        }

        const firstDate = (parsed.firstPlayedDate as string) || visited[0] || today;
        const count = Math.max(
          visited.length,
          typeof parsed.daysPlayedCount === 'number' ? parsed.daysPlayedCount : 1
        );

        return {
          daysPlayedCount: count,
          firstPlayedDate: firstDate,
          visitedDates: visited,
          lastVisitedDate: today,
        };
      })(),

      // Onboarding & Tutorial (Returning players who already have progress are protected)
      onboardingCompleted:
        parsed.onboardingCompleted !== undefined
          ? Boolean(parsed.onboardingCompleted)
          : true,
      tutorialCompleted:
        parsed.tutorialCompleted !== undefined
          ? Boolean(parsed.tutorialCompleted)
          : true,
      townEnvironment:
        (parsed.townEnvironment as any) || 'meadow',

      exteriorPhase,
      inventory: (parsed.inventory as Record<string, number>) || {},
      placedDecorations,

      interiorPhase: typeof parsed.interiorPhase === 'number' ? parsed.interiorPhase : 1,
      interiorInventory,
      interiorDecorations,

      // Café Operations
      isCafeOpen: typeof parsed.isCafeOpen === 'boolean' ? (parsed.isCafeOpen && exteriorPhase >= 8) : exteriorPhase >= 8,
      cafeTheme: typeof (parsed as any).cafeTheme === 'string' ? (parsed as any).cafeTheme : 'wooden',
      cafeAppearance:
        parsed.cafeAppearance && typeof parsed.cafeAppearance === 'object'
          ? {
              wallColorId: (parsed.cafeAppearance as any).wallColorId || 'theme_default',
              floorMaterialId: (parsed.cafeAppearance as any).floorMaterialId || 'theme_default',
              lightingId: (parsed.cafeAppearance as any).lightingId || 'warm_daylight',
            }
          : {
              wallColorId: 'theme_default',
              floorMaterialId: 'theme_default',
              lightingId: 'warm_daylight',
            },
      dailySpecialId: typeof (parsed as any).dailySpecialId === 'string' ? (parsed as any).dailySpecialId : 'special_autumn_maple',
      totalCafeOrdersServed: typeof (parsed as any).totalCafeOrdersServed === 'number' ? (parsed as any).totalCafeOrdersServed : 0,

      dailyCustomers,
      activeCustomerId: (parsed.activeCustomerId as string) || null,
      totalCustomersHelped: typeof parsed.totalCustomersHelped === 'number' ? parsed.totalCustomersHelped : 0,

      // Progression Milestones migration
      unlockedMilestones: (() => {
        const totalQ = typeof parsed.totalQuestsCompleted === 'number' ? parsed.totalQuestsCompleted : 0;
        const list: string[] = Array.isArray(parsed.unlockedMilestones) ? [...(parsed.unlockedMilestones as string[])] : [];
        if (totalQ >= 1 && !list.includes('first_step')) list.push('first_step');
        if (totalQ >= 2 && !list.includes('basic_decor')) list.push('basic_decor');
        if (totalQ >= 8 && !list.includes('pet_companion')) list.push('pet_companion');
        if (totalQ >= 14 && !list.includes('cafe_blueprint')) list.push('cafe_blueprint');
        if (exteriorPhase >= 8 && !list.includes('cafe_community')) list.push('cafe_community');
        return list;
      })(),

      // Pets System
      petState: parsed.petState && typeof parsed.petState === 'object'
        ? {
            unlocked: Boolean((parsed.petState as any).unlocked) || (typeof parsed.totalQuestsCompleted === 'number' && parsed.totalQuestsCompleted >= 8),
            unlockedAt: (parsed.petState as any).unlockedAt,
            activePetId: (parsed.petState as any).activePetId || null,
            pets: (Array.isArray((parsed.petState as any).pets) ? (parsed.petState as any).pets : []).map((p: any) => {
              const entries = Array.isArray(p.journalEntries) ? [...p.journalEntries] : [];
              if (entries.length === 0 && p.adoptedAt) {
                entries.push({
                  id: `journal_${p.id}_adopt`,
                  date: (p.adoptedAt || new Date().toISOString()).split('T')[0],
                  timestamp: p.adoptedAt || new Date().toISOString(),
                  type: 'adoption',
                  icon: '🐾',
                  title: `Welcomed ${p.name || 'Friend'}`,
                  description: `Adopted into Little Steps as a beloved ${p.stage || 'baby'} companion.`,
                  progressHighlight: `Stage: ${p.stage || 'baby'}`,
                });
              }
              return {
                ...p,
                journalEntries: entries,
              };
            }),
            home: (parsed.petState as any).home || {
              bedStyle: 'basket',
              bowlColor: 'cream',
              favoriteToy: 'ball',
            },
            unlockedAccessories: Array.isArray((parsed.petState as any).unlockedAccessories)
              ? (parsed.petState as any).unlockedAccessories
              : ['bell_collar'],
            dailyCareClaimed: typeof (parsed.petState as any).dailyCareClaimed === 'object' && (parsed.petState as any).dailyCareClaimed !== null
              ? (parsed.petState as any).dailyCareClaimed
              : {},
            lastPettingTimestamp: typeof (parsed.petState as any).lastPettingTimestamp === 'number'
              ? (parsed.petState as any).lastPettingTimestamp
              : 0,
          }
        : createDefaultPetState(
            typeof parsed.totalQuestsCompleted === 'number' && parsed.totalQuestsCompleted >= 8
          ),

      energyLevel: (parsed.energyLevel as any) || 'all',
      characterCustomization: (() => {
        const raw =
          parsed.characterCustomization && typeof parsed.characterCustomization === 'object'
            ? {
                ...createDefaultCharacterCustomization(),
                ...(parsed.characterCustomization as any),
              }
            : createDefaultCharacterCustomization();

        const isDressEquipped =
          raw.outfitConfig === 'one_piece' ||
          raw.outfitType === 'dress' ||
          (Boolean(raw.dressStyle) && raw.dressStyle !== 'none' && (!raw.topStyle || raw.topStyle === 'none'));

        if (isDressEquipped) {
          return {
            ...raw,
            outfitConfig: 'one_piece' as const,
            outfitType: 'dress' as const,
            dressStyle: raw.dressStyle && raw.dressStyle !== 'none' ? raw.dressStyle : 'simple_dress',
            topStyle: 'none' as const,
            bottomStyle: 'none' as const,
          };
        } else {
          return {
            ...raw,
            outfitConfig: 'separates' as const,
            outfitType: 'casual' as const,
            topStyle: raw.topStyle && raw.topStyle !== 'none' ? raw.topStyle : 'tshirt',
            bottomStyle: raw.bottomStyle && raw.bottomStyle !== 'none' ? raw.bottomStyle : 'jeans',
            dressStyle: 'none' as const,
          };
        }
      })(),
      achievements: (parsed.achievements as any) || {},
      // Restore Daily Word Puzzle state safely (backward compatible)
      dailyWordState: (() => {
        if (!parsed.dailyWordState || typeof parsed.dailyWordState !== 'object') {
          return undefined;
        }
        const dw = parsed.dailyWordState as any;
        return {
          lastPlayedDate: typeof dw.lastPlayedDate === 'string' ? dw.lastPlayedDate : today,
          word: typeof dw.word === 'string' ? dw.word : '',
          clue: typeof dw.clue === 'string' ? dw.clue : '',
          guesses: Array.isArray(dw.guesses) ? dw.guesses : [],
          status: dw.status === 'won' || dw.status === 'lost' || dw.status === 'playing' ? dw.status : 'playing',
          hintUsed: Boolean(dw.hintUsed),
          revealedIndices: Array.isArray(dw.revealedIndices) ? dw.revealedIndices : [],
          rewardClaimed: Boolean(dw.rewardClaimed),
          goldEarned: typeof dw.goldEarned === 'number' ? dw.goldEarned : 0,
        };
      })(),

      // Restore NPC Quests & In-Game Activities
      npcQuestState: (() => {
        if (!parsed.npcQuestState || typeof parsed.npcQuestState !== 'object') {
          return {
            activeQuest: null,
            completedQuestIds: [],
            cooldowns: {},
          };
        }
        const nq = parsed.npcQuestState as any;
        return {
          activeQuest: nq.activeQuest && typeof nq.activeQuest === 'object' ? nq.activeQuest : null,
          completedQuestIds: Array.isArray(nq.completedQuestIds) ? nq.completedQuestIds : [],
          cooldowns: nq.cooldowns && typeof nq.cooldowns === 'object' ? nq.cooldowns : {},
        };
      })(),

      // Restore Task History & Custom Tasks
      taskHistory: (() => {
        if (!parsed.taskHistory || typeof parsed.taskHistory !== 'object') {
          return {
            completedIds: Array.isArray(parsed.completedQuestIds) ? (parsed.completedQuestIds as string[]) : [],
            skippedIds: [],
            recentlySuggestedIds: [],
          };
        }
        const th = parsed.taskHistory as any;
        return {
          completedIds: Array.isArray(th.completedIds) ? th.completedIds : [],
          skippedIds: Array.isArray(th.skippedIds) ? th.skippedIds : [],
          recentlySuggestedIds: Array.isArray(th.recentlySuggestedIds) ? th.recentlySuggestedIds : [],
        };
      })(),
      customTasks: Array.isArray(parsed.customTasks) ? (parsed.customTasks as Quest[]) : [],

      settings: {
        townName: (parsed.settings as any)?.townName || townName,
        soundEnabled: (parsed.settings as any)?.soundEnabled ?? true,
        sfxVolume: typeof (parsed.settings as any)?.sfxVolume === 'number' ? Math.max(0, Math.min(1, (parsed.settings as any).sfxVolume)) : 0.6,
        musicEnabled: (parsed.settings as any)?.musicEnabled ?? true,
        musicVolume: typeof (parsed.settings as any)?.musicVolume === 'number' ? Math.max(0, Math.min(1, (parsed.settings as any).musicVolume)) : 0.35,
        ambientEnabled: (parsed.settings as any)?.ambientEnabled ?? true,
        reducedMotion: (parsed.settings as any)?.reducedMotion ?? false,
        graphicsQuality: normalizeGraphicsQuality((parsed.settings as any)?.graphicsQuality),
      },
      lastSavedAt: new Date().toISOString(),
    };

    // Save migration to V3 schema
    if (isLegacy || needsExpansionMigration) {
      saveGameStateToStorage(state);
    }

    return state;
  } catch (err) {
    console.error('Failed to load saved state, falling back to clean state:', err);
    return createDefaultGameState();
  }
}

export function saveGameStateToStorage(state: GameState): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const toSave: GameState = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    return true;
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
    return false;
  }
}

export function clearSavedGameState(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear storage:', err);
  }
}
