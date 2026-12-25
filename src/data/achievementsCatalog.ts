/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Achievement } from '../types/game';

export const ACHIEVEMENTS_LIST: Omit<Achievement, 'unlocked' | 'unlockedAt'>[] = [
  {
    id: 'first_quest',
    title: 'First Step',
    description: 'Completed your very first real-life gentle quest.',
    iconName: 'Footprints',
  },
  {
    id: 'first_purchase',
    title: 'Town Shopper',
    description: 'Purchased your first decoration from the village shop.',
    iconName: 'ShoppingBag',
  },
  {
    id: 'first_placed',
    title: 'Budding Landscaper',
    description: 'Placed your first decoration onto the town meadow.',
    iconName: 'Sprout',
  },
  {
    id: 'first_construction',
    title: 'Ground Broken',
    description: 'Broke ground on Stage 1 of the Little Steps Coffee Shop.',
    iconName: 'Hammer',
  },
  {
    id: 'coffee_shop_complete',
    title: 'Grand Opening',
    description: 'Completed all 3 stages of the town Coffee Shop. Welcome!',
    iconName: 'Coffee',
  },
  {
    id: 'five_quests',
    title: 'Gentle Rhythm',
    description: 'Completed 5 real-life quests without rushing.',
    iconName: 'Sparkles',
  },
  {
    id: 'ten_quests',
    title: 'Village Pillar',
    description: 'Completed 10 small daily steps. Look how far you have come.',
    iconName: 'Trophy',
  },
  {
    id: 'town_customized',
    title: 'Town Planner',
    description: 'Arranged and customized at least three decorations in your town.',
    iconName: 'LayoutGrid',
  },
];
