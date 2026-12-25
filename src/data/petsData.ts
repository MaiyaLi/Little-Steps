/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  PetSpecies,
  PetBreedVariant,
  PetGrowthStage,
  PetCareAction,
} from '../types/game';

export interface PetSpeciesMeta {
  species: PetSpecies;
  label: string;
  emoji: string;
  description: string;
  soundName: string;
}

export const PET_SPECIES_LIST: PetSpeciesMeta[] = [
  {
    species: 'cat',
    label: 'Cat',
    emoji: '🐱',
    description: 'Affectionate and purring companion who loves naps and sunbeams.',
    soundName: 'Purr',
  },
  {
    species: 'dog',
    label: 'Dog',
    emoji: '🐶',
    description: 'Loyal and bubbly friend with an ever-wagging tail and happy pounce.',
    soundName: 'Bark',
  },
  {
    species: 'rabbit',
    label: 'Rabbit',
    emoji: '🐰',
    description: 'Gentle, twitchy-nosed fluffball who loves cozy cuddles and clover.',
    soundName: 'Squeak',
  },
  {
    species: 'hamster',
    label: 'Hamster',
    emoji: '🐹',
    description: 'Tiny pocket companion with chubby cheeks and endless curiosity.',
    soundName: 'Chirp',
  },
  {
    species: 'fox',
    label: 'Fox',
    emoji: '🦊',
    description: 'Clever woodland explorer with a grand bushy plume of a tail.',
    soundName: 'Yip',
  },
  {
    species: 'bear',
    label: 'Bear Cub',
    emoji: '🐻',
    description: 'Warm, huggable little cub fond of sweet berries and peaceful yawns.',
    soundName: 'Growl',
  },
  {
    species: 'duck',
    label: 'Duckling',
    emoji: '🦆',
    description: 'Cheerful waddling pal who splashes joyfully in puddles and ponds.',
    soundName: 'Quack',
  },
];

export const PET_BREEDS: PetBreedVariant[] = [
  // Cats
  {
    id: 'cat_orange_tabby',
    species: 'cat',
    name: 'Ginger Marmalade',
    breedLabel: 'Orange Tabby',
    baseColor: '#E68A40',
    secondaryColor: '#FFF1D6',
    accentColor: '#C4621A',
    description: 'Warm golden stripes with a creamy chest and cheerful purr.',
  },
  {
    id: 'cat_tuxedo',
    species: 'cat',
    name: 'Midnight & Milk',
    breedLabel: 'Tuxedo Cat',
    baseColor: '#2B2B2B',
    secondaryColor: '#FFFFFF',
    accentColor: '#FFABAB',
    description: 'Dapper black coat with snowy white bib and paws.',
  },
  {
    id: 'cat_calico',
    species: 'cat',
    name: 'Clover Calico',
    breedLabel: 'Calico Cat',
    baseColor: '#FFF9F0',
    secondaryColor: '#D87A38',
    accentColor: '#36302B',
    description: 'Tri-color patchwork of lucky autumn tones and sweet emerald eyes.',
  },
  {
    id: 'cat_white_fluff',
    species: 'cat',
    name: 'Marshmallow Cloud',
    breedLabel: 'Fluffy White',
    baseColor: '#FFFFFF',
    secondaryColor: '#FFF2F4',
    accentColor: '#FFB8C6',
    description: 'Soft snow-white fur with gentle blush pink ears.',
  },

  // Dogs
  {
    id: 'dog_corgi',
    species: 'dog',
    name: 'Butterscotch Corgi',
    breedLabel: 'Pembroke Corgi',
    baseColor: '#D9893B',
    secondaryColor: '#FFFFFF',
    accentColor: '#2C1D11',
    description: 'Stumpy paws, huge upright fox ears, and boundless enthusiasm.',
  },
  {
    id: 'dog_shiba',
    species: 'dog',
    name: 'Sesame Shiba',
    breedLabel: 'Shiba Inu',
    baseColor: '#CF7B38',
    secondaryColor: '#FFF3E3',
    accentColor: '#26180D',
    description: 'Curled tail and proud stance with soft white cheek patches.',
  },
  {
    id: 'dog_golden',
    species: 'dog',
    name: 'Honey Pup',
    breedLabel: 'Golden Companion',
    baseColor: '#E8B65A',
    secondaryColor: '#F7DB9C',
    accentColor: '#2F2317',
    description: 'Silky golden coat and the gentlest, kindest brown eyes.',
  },
  {
    id: 'dog_dalmatian',
    species: 'dog',
    name: 'Pepper Spot',
    breedLabel: 'Spotted Pup',
    baseColor: '#FAF8F5',
    secondaryColor: '#2E2B2A',
    accentColor: '#D47272',
    description: 'Playful snowy hound with charming spotted markings.',
  },

  // Rabbits
  {
    id: 'rabbit_snowdrop',
    species: 'rabbit',
    name: 'Snowdrop Bunny',
    breedLabel: 'White Angora',
    baseColor: '#FFFFFF',
    secondaryColor: '#FFEBEF',
    accentColor: '#E87D93',
    description: 'Cotton candy fur and long alert ears that twirl at every sound.',
  },
  {
    id: 'rabbit_hazel',
    species: 'rabbit',
    name: 'Hazelnut Lop',
    breedLabel: 'Lop-Eared Hazel',
    baseColor: '#A37752',
    secondaryColor: '#E6D3C1',
    accentColor: '#452D1C',
    description: 'Cozy downward-flopping velvet ears and warm chestnut fur.',
  },
  {
    id: 'rabbit_dutch',
    species: 'rabbit',
    name: 'Panda Dutch',
    breedLabel: 'Dutch Spotted',
    baseColor: '#FFFFFF',
    secondaryColor: '#363432',
    accentColor: '#FFA4B5',
    description: 'Classic panda-style split mask with snowy shoulders.',
  },

  // Hamsters
  {
    id: 'hamster_golden',
    species: 'hamster',
    name: 'Pecan Hamster',
    breedLabel: 'Syrian Golden',
    baseColor: '#D99849',
    secondaryColor: '#FFF6E8',
    accentColor: '#4A2A0C',
    description: 'Round and portly with pouch cheeks ready for sunflower seeds.',
  },
  {
    id: 'hamster_robo',
    species: 'hamster',
    name: 'Silver Dew',
    breedLabel: 'Roborovski Dwarf',
    baseColor: '#BDC4CA',
    secondaryColor: '#F5F7FA',
    accentColor: '#3D454C',
    description: 'Tiny lightning-fast puffball with silvery sheen and white eyebrows.',
  },

  // Foxes
  {
    id: 'fox_red',
    species: 'fox',
    name: 'Autumn Rust',
    breedLabel: 'Red Woodland Fox',
    baseColor: '#D65C2B',
    secondaryColor: '#FFFFFF',
    accentColor: '#1F1B18',
    description: 'Fiery amber coat with a white-tipped tail and black boots.',
  },
  {
    id: 'fox_arctic',
    species: 'fox',
    name: 'Frosty Sprite',
    breedLabel: 'Arctic White Fox',
    baseColor: '#EBF3F7',
    secondaryColor: '#D5E4EC',
    accentColor: '#7895A6',
    description: 'Cool pale coat that blends into winter mornings and snowy hills.',
  },

  // Bears
  {
    id: 'bear_honey',
    species: 'bear',
    name: 'Maple Cub',
    breedLabel: 'Grizzly Cub',
    baseColor: '#784E2D',
    secondaryColor: '#C49774',
    accentColor: '#2B1A0E',
    description: 'Chunky teddy-bear silhouette with round plush ears and caramel snout.',
  },
  {
    id: 'bear_polar',
    species: 'bear',
    name: 'Glacier Cub',
    breedLabel: 'Polar Bear Cub',
    baseColor: '#F2F6F7',
    secondaryColor: '#DFE8EC',
    accentColor: '#1B2226',
    description: 'Soft frosted cub who loves cool breezes and quiet naps.',
  },

  // Ducks
  {
    id: 'duck_yellow',
    species: 'duck',
    name: 'Pip Duckling',
    breedLabel: 'Yellow Call Duck',
    baseColor: '#FFD93D',
    secondaryColor: '#FFEB85',
    accentColor: '#FF7B1C',
    description: 'Bright canary yellow feathers and an adorable orange bill.',
  },
  {
    id: 'duck_mallard',
    species: 'duck',
    name: 'Fern Mallard',
    breedLabel: 'Cottage Mallard',
    baseColor: '#4A6953',
    secondaryColor: '#8C6747',
    accentColor: '#F59E0B',
    description: 'Iridescent emerald crest with warm autumn plumage.',
  },
];

export interface PetAccessory {
  id: string;
  name: string;
  category: 'collar' | 'bowtie' | 'hat' | 'crown';
  costGold: number;
  colorHex: string;
  description: string;
}

export const PET_ACCESSORIES: PetAccessory[] = [
  {
    id: 'bell_collar',
    name: 'Golden Bell Collar',
    category: 'collar',
    costGold: 20,
    colorHex: '#E5A93C',
    description: 'A cozy red ribbon collar with a delicate chiming golden bell.',
  },
  {
    id: 'red_bowtie',
    name: 'Dapper Red Bowtie',
    category: 'bowtie',
    costGold: 25,
    colorHex: '#D44343',
    description: 'A stylish silk-like bowtie for a very distinguished little friend.',
  },
  {
    id: 'flower_crown',
    name: 'Meadow Flower Crown',
    category: 'crown',
    costGold: 35,
    colorHex: '#F075AA',
    description: 'Woven with gentle town daisies, pink buttercups, and clover.',
  },
  {
    id: 'pastel_bandana',
    name: 'Mint Scout Bandana',
    category: 'collar',
    costGold: 20,
    colorHex: '#68B088',
    description: 'A charming triangular neckerchief perfect for town adventures.',
  },
  {
    id: 'star_pendant',
    name: 'Star Wish Locket',
    category: 'collar',
    costGold: 40,
    colorHex: '#60A5FA',
    description: 'A glowing celestial charm that shines softly in twilight.',
  },
];

export interface PetHomeStyle {
  id: 'basket' | 'chalet' | 'cushion' | 'nest';
  name: string;
  costGold: number;
  description: string;
}

export const PET_HOME_STYLES: PetHomeStyle[] = [
  {
    id: 'basket',
    name: 'Woven Wicker Basket',
    costGold: 0,
    description: 'A classic willow basket with a cloud-soft gingham pillow.',
  },
  {
    id: 'chalet',
    name: 'Cozy Wood Chalet',
    costGold: 45,
    description: 'A miniature wooden cabin with a terracotta roof and flower trim.',
  },
  {
    id: 'cushion',
    name: 'Velvet Donut Cushion',
    costGold: 30,
    description: 'An ultra-fluffy round plush bed that pets can sink right into.',
  },
  {
    id: 'nest',
    name: 'Woodland Twig Nest',
    costGold: 35,
    description: 'A rustic hand-woven nest packed with soft fleece and straw.',
  },
];

export interface DailyCareGoal {
  id: PetCareAction;
  action: PetCareAction;
  label: string;
  title: string;
  emoji: string;
  description: string;
  rewardGold: number;
  rewardCareXp: number;
  careXp: number;
}

export const DAILY_CARE_GOALS: DailyCareGoal[] = [
  {
    id: 'feed',
    action: 'feed',
    label: 'Feed',
    title: 'Morning Nourishment',
    emoji: '🥣',
    description: 'Serve a delicious crunchy treat bowl to start the day.',
    rewardGold: 5,
    rewardCareXp: 15,
    careXp: 15,
  },
  {
    id: 'water',
    action: 'water',
    label: 'Water',
    title: 'Fresh Spring Water',
    emoji: '💧',
    description: 'Refill the water dish with crisp, clean town spring water.',
    rewardGold: 5,
    rewardCareXp: 10,
    careXp: 10,
  },
  {
    id: 'brush',
    action: 'brush',
    label: 'Brush',
    title: 'Gentle Coat Brushing',
    emoji: '🪮',
    description: 'Softly comb through their fluffy fur until it shines with comfort.',
    rewardGold: 5,
    rewardCareXp: 15,
    careXp: 15,
  },
  {
    id: 'play',
    action: 'play',
    label: 'Play',
    title: 'Playtime & Favorite Toy',
    emoji: '🧶',
    description: 'Toss a bouncy yarn ball or squeaky toy for joyful exercise.',
    rewardGold: 5,
    rewardCareXp: 15,
    careXp: 15,
  },
  {
    id: 'cuddle',
    action: 'cuddle',
    label: 'Cuddle',
    title: 'Warm Cuddle & Hugs',
    emoji: '💕',
    description: 'Share a quiet moment of warmth, soft head pats, and companionship.',
    rewardGold: 5,
    rewardCareXp: 15,
    careXp: 15,
  },
];

// Compatibility export
export const CARE_ACTIONS = DAILY_CARE_GOALS.map((g) => ({
  action: g.id,
  label: g.label,
  verb: 'caring',
  emoji: g.emoji,
  description: g.description,
  careXp: g.rewardCareXp,
  happinessBonus: 20,
  cooldownSeconds: 0,
}));


export const STAGE_THRESHOLDS = {
  babyMax: 100, // 0 - 99: Baby
  youngMax: 250, // 100 - 249: Young
  adultMin: 250, // 250+: Adult
};

export function getPetStage(careXp: number): PetGrowthStage {
  if (careXp < STAGE_THRESHOLDS.babyMax) return 'baby';
  if (careXp < STAGE_THRESHOLDS.youngMax) return 'young';
  return 'adult';
}

export function getStageTitle(species: PetSpecies, stage: PetGrowthStage): string {
  const titles: Record<PetSpecies, Record<PetGrowthStage, string>> = {
    cat: { baby: 'Kitten', young: 'Young Cat', adult: 'Adult Feline' },
    dog: { baby: 'Puppy', young: 'Young Pup', adult: 'Grown Dog' },
    rabbit: { baby: 'Bunny Kit', young: 'Young Rabbit', adult: 'Adult Hare' },
    hamster: { baby: 'Baby Hamster', young: 'Curious Hamster', adult: 'Wise Hamster' },
    fox: { baby: 'Fox Kit', young: 'Young Fox', adult: 'Woodland Fox' },
    bear: { baby: 'Bear Cub', young: 'Growing Cub', adult: 'Gentle Bear' },
    duck: { baby: 'Duckling', young: 'Young Duck', adult: 'Grand Duck' },
  };
  return titles[species]?.[stage] || stage;
}
