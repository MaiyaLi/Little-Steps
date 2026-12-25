/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { loadSavedGameState, saveGameStateToStorage, createDefaultGameState } from '../utils/storage';
import { GameState, DailyWordState } from '../types/game';

// Mock localStorage in Node environment for testing
const mockStorage: Record<string, string> = {};
(globalThis as any).window = globalThis;
(globalThis as any).localStorage = {
  getItem: (key: string) => mockStorage[key] || null,
  setItem: (key: string, val: string) => {
    mockStorage[key] = val;
  },
  removeItem: (key: string) => {
    delete mockStorage[key];
  },
};

let failed = 0;
console.log('--- Running Persistence & V3 Expansion Migration Unit Tests ---');

// Test 1: Daily Word Puzzle State Persistence
console.log('\n[Test 1] Daily Word Puzzle State Persistence:');
const defaultState = createDefaultGameState();
const sampleDailyWord: DailyWordState = {
  lastPlayedDate: '2026-11-09',
  word: 'COZY',
  clue: 'Warm and snug',
  guesses: ['COLD', 'COZY'],
  status: 'won',
  hintUsed: true,
  revealedIndices: [0],
  rewardClaimed: true,
  goldEarned: 20,
};

const stateWithWord: GameState = {
  ...defaultState,
  gold: 150,
  dailyWordState: sampleDailyWord,
};

saveGameStateToStorage(stateWithWord);
const reloadedState = loadSavedGameState();

if (reloadedState.dailyWordState) {
  const dw = reloadedState.dailyWordState;
  if (
    dw.word === 'COZY' &&
    dw.status === 'won' &&
    dw.rewardClaimed === true &&
    dw.goldEarned === 20 &&
    dw.guesses.length === 2 &&
    dw.guesses[1] === 'COZY'
  ) {
    console.log('✅ PASS: dailyWordState restored with full fidelity (guesses, won status, rewardClaimed).');
  } else {
    console.error('❌ FAIL: dailyWordState restored but values mismatched:', dw);
    failed++;
  }
} else {
  console.error('❌ FAIL: dailyWordState was not restored from storage!');
  failed++;
}

// Test 2: Double Reward Prevention
console.log('\n[Test 2] Double Reward Prevention:');
if (reloadedState.dailyWordState?.rewardClaimed === true) {
  console.log('✅ PASS: rewardClaimed is true on reload, preventing duplicate reward claiming.');
} else {
  console.error('❌ FAIL: rewardClaimed reset to false!');
  failed++;
}

// Test 3: Backward Compatibility & V2 -> V3 World/Café Expansion Migration
console.log('\n[Test 3] Backward Compatibility & V2 -> V3 Expansion Migration:');
const legacyJson = JSON.stringify({
  version: 2,
  townName: 'Old Meadow',
  gold: 280,
  lastQuestDate: '2026-11-09',
  activeQuests: [],
  completedQuestIds: [],
  totalQuestsCompleted: 5,
  exteriorPhase: 8,
  interiorPhase: 6,
  inventory: {
    garden_bench: 2,
    small_tree: 3,
  },
  placedDecorations: [
    {
      instanceId: 'old_town_1',
      itemId: 'garden_bench',
      gridX: 7,
      gridY: 5,
      rotation: 90,
      placedAt: '2026-11-09T10:00:00.000Z',
    },
  ],
  interiorInventory: {
    cafe_wood_table: 2,
    cafe_wood_chair: 4,
  },
  interiorDecorations: [
    {
      instanceId: 'old_int_clear',
      itemId: 'cafe_wood_table',
      gridX: 1,
      gridY: 2,
      rotation: 0,
      placedAt: '2026-11-09T10:00:00.000Z',
    },
    {
      instanceId: 'old_int_counter_overlap',
      itemId: 'cafe_wood_chair',
      gridX: 4, // +2 => col 6
      gridY: 0, // +1 => row 1 (counter zone)
      rotation: 0,
      placedAt: '2026-11-09T10:00:00.000Z',
    },
  ],
  petState: {
    unlocked: true,
    activePetId: 'pet_mochi',
    pets: [{ id: 'pet_mochi', name: 'Mochi', type: 'cat', stage: 'baby', adoptedAt: '2026-11-08T10:00:00.000Z' }],
  },
  // No dailyWordState, no npcQuestState, no cafeAppearance
});
mockStorage['LITTLE_STEPS_COZY_TOWN_V2'] = legacyJson;

const loadedLegacy = loadSavedGameState();
const migratedTownItem = loadedLegacy.placedDecorations.find((d) => d.instanceId === 'old_town_1');
const migratedClearInt = loadedLegacy.interiorDecorations.find((d) => d.instanceId === 'old_int_clear');
const migratedOverlapInt = loadedLegacy.interiorDecorations.find((d) => d.instanceId === 'old_int_counter_overlap');

if (
  loadedLegacy.version === 3 &&
  loadedLegacy.townName === 'Old Meadow' &&
  loadedLegacy.gold === 280 &&
  loadedLegacy.inventory.garden_bench === 2 &&
  loadedLegacy.interiorInventory.cafe_wood_chair === 4 &&
  loadedLegacy.petState.pets.length === 1 &&
  loadedLegacy.petState.pets[0].name === 'Mochi'
) {
  console.log('✅ PASS: Legacy save preserved Gold, inventories, pets, and bumped schema cleanly to v3.');
} else {
  console.error('❌ FAIL: Legacy state preservation failed:', loadedLegacy);
  failed++;
}

if (
  migratedTownItem?.gridX === 11 &&
  migratedTownItem?.gridY === 8 &&
  migratedClearInt?.gridX === 3 &&
  migratedClearInt?.gridY === 3 &&
  !migratedClearInt?.relocationNeeded &&
  migratedOverlapInt?.gridX === 6 &&
  migratedOverlapInt?.gridY === 1 &&
  migratedOverlapInt?.relocationNeeded === true
) {
  console.log('✅ PASS: V2 -> V3 coordinate migration shifted town (+4,+3) & interior (+2,+1) and safely flagged counter overlap without deleting items.');
} else {
  console.error('❌ FAIL: Coordinate migration mismatch:', {
    migratedTownItem,
    migratedClearInt,
    migratedOverlapInt,
  });
  failed++;
}

// Re-loading the already migrated v3 save must remain idempotent (no double-shift!)
const reloadedSecondTime = loadSavedGameState();
const secondTownItem = reloadedSecondTime.placedDecorations.find((d) => d.instanceId === 'old_town_1');
if (secondTownItem?.gridX === 11 && secondTownItem?.gridY === 8) {
  console.log('✅ PASS: Second load of migrated v3 save is idempotent (no duplicate coordinate shift).');
} else {
  console.error('❌ FAIL: Coordinate migration re-applied on reload:', secondTownItem);
  failed++;
}

if (loadedLegacy.dailyWordState === undefined && loadedLegacy.npcQuestState?.activeQuest === null && loadedLegacy.cafeAppearance?.wallColorId === 'theme_default') {
  console.log('✅ PASS: Default dailyWordState, npcQuestState, and cafeAppearance safely initialized for legacy saves.');
} else {
  console.error('❌ FAIL: Default field initialization mismatch on legacy save:', {
    dailyWordState: loadedLegacy.dailyWordState,
    npcQuestState: loadedLegacy.npcQuestState,
    cafeAppearance: loadedLegacy.cafeAppearance,
  });
  failed++;
}

// Test 4: Audio Preferences Persistence
console.log('\n[Test 4] Audio Preferences Persistence:');
const stateWithCustomAudio: GameState = {
  ...defaultState,
  settings: {
    ...defaultState.settings,
    soundEnabled: false,
    sfxVolume: 0.25,
    musicEnabled: true,
    musicVolume: 0.45,
    ambientEnabled: false,
  },
};
saveGameStateToStorage(stateWithCustomAudio);
const reloadedAudioState = loadSavedGameState();

if (
  reloadedAudioState.settings.soundEnabled === false &&
  Math.abs((reloadedAudioState.settings.sfxVolume ?? 0) - 0.25) < 0.001 &&
  reloadedAudioState.settings.musicEnabled === true &&
  Math.abs((reloadedAudioState.settings.musicVolume ?? 0) - 0.45) < 0.001 &&
  reloadedAudioState.settings.ambientEnabled === false
) {
  console.log('✅ PASS: Audio preferences persisted and restored accurately.');
} else {
  console.error('❌ FAIL: Audio settings mismatched:', reloadedAudioState.settings);
  failed++;
}

// Test 5: Customizable Café Appearance, Furniture Variants & Multi-Tile Rotations Persistence
console.log('\n[Test 5] Customizable Café Appearance, Variants & Rotations Persistence:');
const customizedState: GameState = {
  ...defaultState,
  cafeAppearance: {
    wallColorId: 'sage_leaf',
    floorMaterialId: 'terracotta_tile',
    lightingId: 'golden_hour',
  },
  interiorDecorations: [
    {
      instanceId: 'custom_table_1',
      itemId: 'cafe_large_table',
      gridX: 1,
      gridY: 2,
      rotation: 90,
      variant: 'walnut',
      placedAt: '2026-11-13T04:00:00.000Z',
    },
  ],
};
saveGameStateToStorage(customizedState);
const reloadedCustomState = loadSavedGameState();
const customTable = reloadedCustomState.interiorDecorations.find((d) => d.instanceId === 'custom_table_1');

if (
  reloadedCustomState.cafeAppearance?.wallColorId === 'sage_leaf' &&
  reloadedCustomState.cafeAppearance?.floorMaterialId === 'terracotta_tile' &&
  reloadedCustomState.cafeAppearance?.lightingId === 'golden_hour' &&
  customTable?.rotation === 90 &&
  customTable?.variant === 'walnut'
) {
  console.log('✅ PASS: Café wall/floor/lighting appearance and furniture variants/rotations persisted accurately.');
} else {
  console.error('❌ FAIL: Café appearance or variant persistence mismatch:', {
    cafeAppearance: reloadedCustomState.cafeAppearance,
    customTable,
  });
  failed++;
}

if (failed === 0) {
  console.log('\n🎉 ALL PERSISTENCE & V3 MIGRATION TESTS PASSED SUCCESSFULLY!');
  process.exit(0);
} else {
  console.error(`\n❌ ${failed} PERSISTENCE TEST(S) FAILED`);
  process.exit(1);
}
