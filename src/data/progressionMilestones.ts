/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProgressionMilestone, GameState, getCafeConstructionState } from '../types/game';

export const PROGRESSION_MILESTONES: ProgressionMilestone[] = [
  {
    id: 'first_step',
    title: 'First Gentle Step',
    shortDesc: 'Welcome to your cozy town.',
    unlockRequirementText: 'Complete 1 daily real-life task',
    featureUnlockedName: 'Town Sign & Daily Tasks',
    targetQuests: 1,
  },
  {
    id: 'basic_decor',
    title: 'Town Landscaping',
    shortDesc: 'Bring color and flora to your village.',
    unlockRequirementText: 'Complete 2 daily real-life tasks',
    featureUnlockedName: 'Workshop Build Menu',
    targetQuests: 2,
  },
  {
    id: 'first_visitor',
    title: 'Friendly Neighbor',
    shortDesc: 'A traveler stops by your quiet meadow.',
    unlockRequirementText: 'Complete 4 daily real-life tasks',
    featureUnlockedName: 'Visiting Town Neighbors',
    targetQuests: 4,
  },
  {
    id: 'dressing_room',
    title: 'Personal Style',
    shortDesc: 'Express yourself with cute outfits & hairstyles.',
    unlockRequirementText: 'Complete 6 daily real-life tasks',
    featureUnlockedName: 'Dressing Room & Style Studio',
    targetQuests: 6,
  },
  {
    id: 'pet_companion',
    title: 'Cozy Pet Companion',
    shortDesc: 'Adopt a sweet animal friend in town.',
    unlockRequirementText: 'Complete 8 daily real-life tasks',
    featureUnlockedName: 'Pet Companion & Adoption',
    targetQuests: 8,
  },
  {
    id: 'pet_journal',
    title: 'Pet Growth Journal',
    shortDesc: 'Document your companion\'s growth and sweet memories.',
    unlockRequirementText: 'Complete 11 daily real-life tasks',
    featureUnlockedName: 'Pet Growth Journal & Milestones',
    targetQuests: 11,
  },
  {
    id: 'cafe_blueprint',
    title: 'Café Planning',
    shortDesc: 'Begin foundation work on the town café plot.',
    unlockRequirementText: 'Complete 14 daily real-life tasks',
    featureUnlockedName: 'Café Blueprint & Phased Construction',
    targetQuests: 14,
  },
  {
    id: 'cafe_grand_opening',
    title: 'Café Grand Opening',
    shortDesc: 'Grand Opening of your signature café interior.',
    unlockRequirementText: 'Complete Exterior Phase 8',
    featureUnlockedName: 'Café Interior Access & Barista Serving',
    targetQuests: 18,
    targetCafePhase: 8,
  },
];

export function isMilestoneCompleted(milestoneId: string, state: GameState): boolean {
  const m = PROGRESSION_MILESTONES.find((item) => item.id === milestoneId);
  if (!m) return false;

  // Preserve existing progression: if state already has pets unlocked or cafe built
  if (milestoneId === 'first_step' && state.totalQuestsCompleted >= 1) return true;
  if (milestoneId === 'basic_decor' && (state.totalQuestsCompleted >= 2 || state.placedDecorations.length > 2)) return true;
  if (milestoneId === 'first_visitor' && (state.totalQuestsCompleted >= 4 || state.totalCustomersHelped > 0)) return true;
  if (milestoneId === 'dressing_room' && (state.totalQuestsCompleted >= 6 || state.characterCustomization !== undefined)) return true;
  if (milestoneId === 'pet_companion' && (state.petState?.unlocked || state.totalQuestsCompleted >= 8)) return true;
  if (milestoneId === 'pet_journal' && (state.totalQuestsCompleted >= 11 || (state.petState?.pets && state.petState.pets.length > 0))) return true;
  if (milestoneId === 'cafe_blueprint' && (state.totalQuestsCompleted >= 14 || state.exteriorPhase >= 2)) return true;
  if (milestoneId === 'cafe_grand_opening' && state.exteriorPhase >= 8) return true;

  const questsMet = state.totalQuestsCompleted >= m.targetQuests;
  if (m.targetCafePhase) {
    return questsMet && state.exteriorPhase >= m.targetCafePhase;
  }
  return questsMet;
}

export function getCurrentMilestone(state: GameState): ProgressionMilestone {
  for (const milestone of PROGRESSION_MILESTONES) {
    if (!isMilestoneCompleted(milestone.id, state)) {
      return milestone;
    }
  }
  return PROGRESSION_MILESTONES[PROGRESSION_MILESTONES.length - 1];
}

export function isFeatureUnlocked(
  feature:
    | 'build'
    | 'visitors'
    | 'customizer'
    | 'pet'
    | 'pet_journal'
    | 'cafe_build'
    | 'cafe_interior'
    | 'advanced_decor',
  state: GameState
): boolean {
  switch (feature) {
    case 'build':
      return (
        state.totalQuestsCompleted >= 2 ||
        state.placedDecorations.length > 3 ||
        state.exteriorPhase >= 2
      );
    case 'visitors':
      // Visitors start appearing only at 4+ completed tasks
      return (
        state.totalQuestsCompleted >= 4 ||
        state.totalCustomersHelped > 0 ||
        Boolean(state.activeCustomerId) ||
        state.exteriorPhase >= 2
      );
    case 'customizer':
      // Unlocked at 6+ tasks or if already saved customization
      return (
        state.totalQuestsCompleted >= 6 ||
        state.exteriorPhase >= 2 ||
        Boolean(state.characterCustomization)
      );
    case 'pet':
      return Boolean(
        state.petState?.unlocked ||
        state.totalQuestsCompleted >= 8 ||
        (state.petState?.pets && state.petState.pets.length > 0)
      );
    case 'pet_journal':
      return (
        state.totalQuestsCompleted >= 11 ||
        Boolean(state.petState?.pets && state.petState.pets.length > 0)
      );
    case 'cafe_build':
      return state.totalQuestsCompleted >= 14 || state.exteriorPhase >= 2;
    case 'cafe_interior':
      // CRITICAL: ONLY accessible when exterior is fully constructed (Phase 8)!
      return state.exteriorPhase >= 8;
    case 'advanced_decor':
      return state.totalQuestsCompleted >= 18 || state.exteriorPhase >= 8;
    default:
      return true;
  }
}
