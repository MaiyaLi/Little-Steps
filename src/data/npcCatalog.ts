/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NpcQuest, NpcActivityType } from '../types/game';

export interface TownNpc {
  id: string;
  name: string;
  title: string;
  role: string;
  bio: string;
  dialogueGreeting: string;
  avatarColor: string;
  hairColor: string;
  shirtColor: string;
  accessory?: 'flower' | 'hat' | 'book' | 'scarf' | 'mug' | 'glasses';
  townGridX: number;
  townGridY: number;
  quest: NpcQuestTemplate;
}

export interface NpcQuestTemplate {
  id: string;
  activityType: NpcActivityType;
  title: string;
  description: string;
  dialogueOffer: string;
  dialogueProgress: string;
  dialogueComplete: string;
  objectiveText: string;
  targetCount: number;
  rewardGold: number;
  cooldownHours: number; // e.g. 12 hours before repeatable
  // Interactive 3D targets in town
  targets: {
    id: string;
    label: string;
    gridX: number;
    gridY: number;
    icon: string;
  }[];
}

export const TOWN_NPCS: TownNpc[] = [
  {
    id: 'npc_daisy_florist',
    name: 'Daisy',
    title: 'The Meadow Florist',
    role: 'Florist',
    bio: 'Arranges wildflowers in terracotta pots and loves the smell of morning rain on sweet peas.',
    dialogueGreeting: '“Hello friend! Look how softly the morning dew rests on the petals.”',
    avatarColor: '#F7D8C4',
    hairColor: '#B57438',
    shirtColor: '#9C6F9E',
    accessory: 'flower',
    townGridX: 8,
    townGridY: 9,
    quest: {
      id: 'quest_water_flowers',
      activityType: 'flowers',
      title: 'Tender Flower Care',
      description: 'Daisy needs help watering three blossoming flower planters around the town square.',
      dialogueOffer:
        '“The sun is warm today and three flower beds across the path could use a gentle splash of fresh water. Would you mind giving them a quick drink?”',
      dialogueProgress:
        '“There are still flowers waiting for a gentle drink! Check along the stone pathway.”',
      dialogueComplete:
        '“Oh, they look so vibrant and happy now! Thank you for taking such sweet care of our meadow blooms. Here is a little token for your kindness.”',
      objectiveText: 'Water thirsty flower planters in town',
      targetCount: 3,
      rewardGold: 20,
      cooldownHours: 6,
      targets: [
        { id: 'flower_target_1', label: 'Clover Planter', gridX: 7, gridY: 8, icon: '🌸' },
        { id: 'flower_target_2', label: 'Sun Petunia Bed', gridX: 11, gridY: 7, icon: '🌻' },
        { id: 'flower_target_3', label: 'Sweet Jasmine Pot', gridX: 12, gridY: 9, icon: '🌺' },
      ],
    },
  },
  {
    id: 'npc_theo_gardener',
    name: 'Theo',
    title: 'The Town Gardener',
    role: 'Gardener',
    bio: 'Always has cedar clippers in his pocket and knows every variety of moss and clover in town.',
    dialogueGreeting: '“Good day! The earth is rich and damp today. A wonderful afternoon for a stroll.”',
    avatarColor: '#E6C2A0',
    hairColor: '#784723',
    shirtColor: '#588A53',
    accessory: 'hat',
    townGridX: 13,
    townGridY: 10,
    quest: {
      id: 'quest_tidy_leaves',
      activityType: 'garden_leaves',
      title: 'Meadow Pathway Sweep',
      description: 'Collect three scattered golden leaf piles along the cobblestone paths for compost.',
      dialogueOffer:
        '“A gentle autumn gust blew golden maple leaves along the walkways. Could you gather three leaf piles for the garden mulch?”',
      dialogueProgress:
        '“Keep an eye on the cobblestones! There are still scattered autumn leaves to collect.”',
      dialogueComplete:
        '“Wonderful! These dry leaves will make rich mulch for our saplings. Thank you for keeping our village paths so tidy!”',
      objectiveText: 'Collect golden leaf piles from walkways',
      targetCount: 3,
      rewardGold: 20,
      cooldownHours: 6,
      targets: [
        { id: 'leaf_target_1', label: 'Golden Maple Pile', gridX: 9, gridY: 9, icon: '🍂' },
        { id: 'leaf_target_2', label: 'Oak Leaf Cluster', gridX: 12, gridY: 10, icon: '🍁' },
        { id: 'leaf_target_3', label: 'Birch Leaves', gridX: 15, gridY: 9, icon: '🍂' },
      ],
    },
  },
  {
    id: 'npc_oliver_baker',
    name: 'Oliver',
    title: 'The Village Baker & Café Host',
    role: 'Café Owner',
    bio: 'Bakes warm brioche loaves and spiced cinnamon rolls that fill the entire street with warmth.',
    dialogueGreeting: '“Ah, welcome! The ovens just finished a warm batch of honey oat scones.”',
    avatarColor: '#F5DCBE',
    hairColor: '#B08852',
    shirtColor: '#C49A45',
    accessory: 'mug',
    townGridX: 15,
    townGridY: 8,
    quest: {
      id: 'quest_pastry_delivery',
      activityType: 'cafe_prep',
      title: 'Warm Pastry Delivery',
      description: 'Deliver a warm bag of fresh cardamom rolls to Daisy tending the garden flowerbeds.',
      dialogueOffer:
        '“I baked extra cardamom rolls for our friend Daisy over by the flower garden, but I cannot leave the ovens unattended. Would you deliver this warm box to her?”',
      dialogueProgress:
        '“Daisy is caring for the blooms near the sunny garden patch. She will love these warm cardamom rolls!”',
      dialogueComplete:
        '“You brought a bright smile to Daisy! Thank you so much for helping with the morning delivery. Here is your share of the café earnings!”',
      objectiveText: 'Deliver warm pastry box to Daisy at the garden',
      targetCount: 1,
      rewardGold: 25,
      cooldownHours: 6,
      targets: [
        { id: 'pastry_target_1', label: 'Daisy at the Garden', gridX: 8, gridY: 9, icon: '🥐' },
      ],
    },
  },
];

/**
 * Checks if a specific NPC quest is on cooldown.
 */
export function isQuestOnCooldown(
  questId: string,
  cooldowns: Record<string, number> = {}
): { onCooldown: boolean; remainingMinutes: number } {
  const cdTimestamp = cooldowns[questId];
  if (!cdTimestamp) return { onCooldown: false, remainingMinutes: 0 };
  const now = Date.now();
  if (now >= cdTimestamp) return { onCooldown: false, remainingMinutes: 0 };
  const remaining = Math.ceil((cdTimestamp - now) / 60000);
  return { onCooldown: true, remainingMinutes: remaining };
}
