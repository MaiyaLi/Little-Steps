/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type QuestCategory =
  | 'self-care'
  | 'everyday'
  | 'productive'
  | 'mindfulness'
  | 'growth'
  | 'rest'
  | 'learning'
  | 'movement'
  | 'creativity'
  | 'social';

export type TaskDifficulty = 'tiny' | 'small' | 'growing';
export type EnergyLevel = 'low' | 'medium' | 'high';
export type EnvironmentType = 'exterior' | 'interior';

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  energy: EnergyLevel;
  difficulty?: TaskDifficulty;
  durationMinutes: string;
  coinReward: number; // Gold reward (5, 10, 15)
  completed: boolean;
  completedAt?: string;
  isCustom?: boolean;
}

export type ItemCategory = 
  | 'plant' 
  | 'furniture' 
  | 'structure' 
  | 'path' 
  | 'lighting' 
  | 'decor' 
  | 'seating' 
  | 'equipment'
  | 'pet';

export type BuildMenuCategory = 'outdoor' | 'cafe_exterior' | 'cafe_interior' | 'pet_home';

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number; // In Gold
  category: ItemCategory;
  environment: EnvironmentType;
  buildCategory?: BuildMenuCategory;
  requiredDaysPlayed?: number; // Distinct calendar days milestone to unlock in shop
  width: number;
  height: number;
}

export interface PlacedDecoration {
  instanceId: string;
  itemId: string;
  gridX: number;
  gridY: number;
  rotation?: number; // 0, 90, 180, 270 degrees
  variant?: string; // color / material finish id (e.g. 'default', 'oak', 'walnut', 'sage', 'cream', 'terracotta')
  relocationNeeded?: boolean; // flagged non-destructively during save migration if overlapping fixtures
  placedAt: string;
}

export interface CafeAppearanceSettings {
  wallColorId: string;
  floorMaterialId: string;
  lightingId: string;
}

export interface Customer {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatarColor: string;
  hairColor: string;
  shirtColor: string;
  accessory?: 'glasses' | 'hat' | 'scarf' | 'book' | 'flower' | 'mug';
  greeting: string;
  challengeTitle: string;
  challengeDescription: string;
  challengeDurationMinutes: number;
  successRewardGold: number;
  consolationRewardGold: number;
  status: 'available' | 'accepted' | 'completed' | 'missed' | 'declined';
  acceptedAt?: string;
  deadlineTimestamp?: number;
  completedAt?: string;
  outcomeNote?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export type MilestoneId =
  | 'first_step'
  | 'basic_decor'
  | 'first_visitor'
  | 'dressing_room'
  | 'pet_companion'
  | 'pet_journal'
  | 'cafe_blueprint'
  | 'cafe_grand_opening'
  | 'cafe_community'
  | 'town_sanctuary';

export interface ProgressionMilestone {
  id: MilestoneId;
  title: string;
  shortDesc: string;
  unlockRequirementText: string;
  featureUnlockedName: string;
  targetQuests: number;
  targetCafePhase?: number;
}

export type PetSpecies = 'cat' | 'dog' | 'rabbit' | 'hamster' | 'fox' | 'bear' | 'duck';
export type PetGrowthStage = 'baby' | 'young' | 'adult';
export type PetCareAction = 'feed' | 'water' | 'play_groom' | 'brush' | 'play' | 'cuddle';

export interface PetBreedVariant {
  id: string;
  species: PetSpecies;
  name: string;
  breedLabel: string;
  baseColor: string;
  secondaryColor?: string;
  accentColor?: string;
  description: string;
}

export interface PetJournalEntry {
  id: string;
  date?: string; // YYYY-MM-DD
  timestamp: number | string; // Support numeric epoch timestamp or ISO string
  type: 'adoption' | 'milestone' | 'growth' | 'care' | 'affection' | 'accessory';
  icon?: string;
  emoji?: string;
  title: string;
  description: string;
  progressHighlight?: string;
  goldAwarded?: number;
  xpAwarded?: number;
}

export interface PetData {
  id: string;
  species: PetSpecies;
  breedId: string;
  name: string;
  stage: PetGrowthStage;
  careXp: number; // 0..100 (Baby), 100..250 (Young), 250+ (Adult)
  happiness: number; // 0..100
  accessoryId?: string; // e.g. 'bell_collar', 'red_bowtie', 'flower_crown'
  adoptedAt: string;
  lastCareTimestamps: Partial<Record<string, number>>;
  journalEntries?: PetJournalEntry[];
}

export interface PetHomeCustomization {
  bedStyle: 'basket' | 'chalet' | 'cushion' | 'nest';
  bowlColor: 'cream' | 'brass' | 'mint' | 'terracotta';
  favoriteToy: 'ball' | 'bone' | 'feather' | 'duck';
}

export interface PetSystemState {
  unlocked: boolean;
  unlockedAt?: string;
  activePetId: string | null;
  pets: PetData[];
  home: PetHomeCustomization;
  unlockedAccessories: string[];
  // Tracks genuine daily care goals claimed by date key: e.g. "2026-10-28_feed" -> ISO timestamp
  dailyCareClaimed: Record<string, string>;
  // Timestamp of last affection petting to enforce short interaction cooldown (no rewards)
  lastPettingTimestamp?: number;
}

export type CharacterGender = 'feminine' | 'masculine';
export type OutfitConfiguration = 'separates' | 'one_piece';

export type HairStyle =
  | 'short_bob'
  | 'long_straight'
  | 'long_wavy'
  | 'wavy_long'
  | 'curly_soft'
  | 'ponytail'
  | 'twin_tails'
  | 'braided_hair'
  | 'bun'
  | 'short_textured'
  | 'side_parted'
  | 'short_tidy'
  | 'messy_shag'
  | 'bob_cut'
  | 'double_buns'
  | 'straight_bangs'
  | 'side_braid'
  | 'fluffy_afro'
  | 'undercut'
  | 'pixie_cut'
  | 'space_buns'
  | 'half_updo'
  | 'low_ponytail'
  | 'wavy_bob';

export type HairColor =
  | 'espresso'
  | 'soft_brown'
  | 'golden_blonde'
  | 'auburn_red'
  | 'pastel_pink'
  | 'lavender'
  | 'mint_green'
  | 'silver_ash';

export type SkinTone =
  | 'fair'
  | 'peach'
  | 'warm_beige'
  | 'honey_tan'
  | 'olive'
  | 'deep_bronze';

export type EyeColor =
  | 'dark_cocoa'
  | 'sky_blue'
  | 'hazel'
  | 'forest_green'
  | 'amber';

export type Expression =
  | 'gentle_smile'
  | 'cheerful'
  | 'calm'
  | 'shy_blush'
  | 'winking';

export type TopStyle =
  | 'tshirt'
  | 'long_sleeve'
  | 'sweater'
  | 'hoodie'
  | 'blouse'
  | 'cardigan'
  | 'crop_top'
  | 'button_shirt'
  | 'dungarees'
  | 'vest'
  | 'turtleneck'
  | 'polo'
  | 'oversized'
  | 'cropped_jacket';

export type DressStyle =
  | 'none'
  | 'casual_dress'
  | 'sundress'
  | 'sweater_dress'
  | 'formal_dress'
  | 'patterned_dress'
  | 'apron_dress'
  | 'cottage_dress';

export type BottomStyle =
  | 'pants'
  | 'jeans'
  | 'shorts'
  | 'skirt'
  | 'pleated_skirt'
  | 'long_skirt'
  | 'sweatpants'
  | 'cargo_pants'
  | 'overalls_shorts'
  | 'wide_leg';

export type ClothingColor =
  | 'cream'
  | 'blush_pink'
  | 'soft_pink'
  | 'sage_mint'
  | 'lavender'
  | 'sky_blue'
  | 'butter_yellow'
  | 'mocha'
  | 'terracotta'
  | 'denim'
  | 'charcoal';

export type ShoeStyle =
  | 'sneakers'
  | 'boots'
  | 'flats'
  | 'sandals'
  | 'loafers'
  | 'slip_ons'
  | 'clogs'
  | 'rain_boots';

export type ShoeColor =
  | 'white'
  | 'brown'
  | 'black'
  | 'pink';

export type CharacterAccessory =
  | 'none'
  | 'wire_glasses'
  | 'sunglasses'
  | 'beret'
  | 'sun_hat'
  | 'hair_bow'
  | 'cozy_scarf'
  | 'cat_ears'
  | 'flower_clip'
  | 'hair_clips'
  | 'shoulder_bag'
  | 'beanie'
  | 'straw_boater'
  | 'earmuffs';

export interface CharacterCustomization {
  gender?: CharacterGender;
  outfitConfig?: OutfitConfiguration; // 'separates' (top + bottom + shoes) vs 'one_piece' (dress + shoes)
  outfitType?: 'separates' | 'two_piece' | 'dress' | 'one_piece'; // backwards compatibility
  hairStyle: HairStyle;
  hairColor: HairColor;
  skinTone: SkinTone;
  eyeColor: EyeColor;
  expression: Expression;
  // Configuration A (Separate Outfit)
  topStyle?: TopStyle;
  topColor?: ClothingColor;
  bottomStyle?: BottomStyle;
  bottomColor?: ClothingColor;
  // Configuration B (One-Piece Outfit)
  dressStyle?: DressStyle;
  dressColor?: ClothingColor;
  // Footwear & Accessories (Both configurations)
  shoeStyle: ShoeStyle;
  shoeColor: ShoeColor;
  accessory: CharacterAccessory;
}

export type CafeConstructionState = 'unbuilt' | 'planning' | 'building' | 'built';

export function getCafeConstructionState(state: {
  exteriorPhase: number;
  totalQuestsCompleted?: number;
  cafeUnlocked?: boolean;
}): CafeConstructionState {
  if (state.exteriorPhase >= 8) return 'built';
  if (state.exteriorPhase > 1) return 'building';
  if (state.exteriorPhase === 1) {
    if ((state.totalQuestsCompleted ?? 0) >= 14 || state.cafeUnlocked) {
      return 'planning';
    }
    return 'unbuilt';
  }
  return 'unbuilt';
}

export function canEnterCafeInterior(state: {
  exteriorPhase: number;
  totalQuestsCompleted?: number;
  cafeUnlocked?: boolean;
}): boolean {
  return state.exteriorPhase >= 8;
}

export function getCafeEntranceInfo(state: {
  exteriorPhase: number;
  totalQuestsCompleted?: number;
  cafeUnlocked?: boolean;
}): { allowed: boolean; reason: string; state: CafeConstructionState } {
  const constructionState = getCafeConstructionState(state);
  if (constructionState === 'built') {
    return { allowed: true, reason: 'Café is fully built and open.', state: 'built' };
  }
  if (constructionState === 'unbuilt') {
    return {
      allowed: false,
      reason: 'Your café has not been planned yet. Take small steps in town first!',
      state: 'unbuilt',
    };
  }
  if (constructionState === 'planning') {
    return {
      allowed: false,
      reason: 'Your café is still in planning. Begin construction on the blueprint plot!',
      state: 'planning',
    };
  }
  return {
    allowed: false,
    reason: "Your café is still being built. Come back when it's ready!",
    state: 'building',
  };
}

export interface GameSettings {
  townName: string;
  soundEnabled: boolean;
  sfxVolume?: number; // 0.0 to 1.0 (default: 0.6)
  musicEnabled?: boolean; // default: true
  musicVolume?: number; // 0.0 to 1.0 (default: 0.35)
  ambientEnabled?: boolean; // default: true
  reducedMotion: boolean;
  graphicsQuality?: 'high' | 'balanced' | 'performance';
}

export type NpcActivityType = 'flowers' | 'cafe_prep' | 'garden_leaves' | 'books' | 'letter' | 'lakeside';

export interface NpcQuest {
  id: string;
  npcId: string;
  npcName: string;
  title: string;
  description: string;
  objectiveText: string;
  targetCount: number;
  currentCount: number;
  rewardGold: number;
  status: 'available' | 'active' | 'completed';
  activityType: NpcActivityType;
  acceptedAt?: string;
  completedAt?: string;
}

export interface NpcQuestState {
  activeQuest: NpcQuest | null;
  completedQuestIds: string[];
  cooldowns: Record<string, number>; // questId -> epoch ms
}

export interface TaskHistoryState {
  completedIds: string[];
  skippedIds: string[];
  recentlySuggestedIds: string[];
}

export type TownEnvironmentType = 'meadow' | 'forest' | 'lake' | 'mountain';

export interface GameState {
  version: number;
  townName: string;
  gold: number; // Formerly coins, preserved and migrated
  currentLocation: 'town' | 'cafe_interior';
  lastQuestDate: string; // YYYY-MM-DD
  activeQuests: Quest[];
  completedQuestIds: string[];
  totalQuestsCompleted: number;

  // Onboarding & Tutorial
  onboardingCompleted?: boolean;
  tutorialCompleted?: boolean;
  townEnvironment?: TownEnvironmentType;

  // Distinct Calendar Days Visited Progression
  daysPlayedCount: number;
  firstPlayedDate: string;
  visitedDates: string[];
  lastVisitedDate: string;

  // Gradual Progression Milestones
  unlockedMilestones: string[];

  // Exterior Town
  exteriorPhase: number; // 1 to 8 (replaces 0..3)
  inventory: Record<string, number>; // exterior item id -> owned count
  placedDecorations: PlacedDecoration[]; // exterior placed items

  // Café Interior
  interiorPhase: number; // 1 to 8
  interiorInventory: Record<string, number>; // interior item id -> owned count
  interiorDecorations: PlacedDecoration[]; // interior placed items

  // Café Operations
  isCafeOpen: boolean;
  cafeTheme?: string; // 'wooden' | 'garden' | 'modern' | 'books' | 'country' | 'evening'
  cafeAppearance?: CafeAppearanceSettings;
  dailySpecialId?: string; // Active Daily Special menu item
  totalCafeOrdersServed?: number;

  // Daily Customers
  dailyCustomers: Customer[];
  activeCustomerId: string | null;
  totalCustomersHelped: number;

  // Pets System
  petState: PetSystemState;

  // Player Character Customization
  characterCustomization?: CharacterCustomization;

  // Daily Word Puzzle Mini-game
  dailyWordState?: DailyWordState;

  // NPC Quests & In-Game Activities
  npcQuestState?: NpcQuestState;

  // Task History & Customization
  taskHistory?: TaskHistoryState;
  customTasks?: Quest[];

  energyLevel: EnergyLevel | 'all';
  achievements: Record<string, { unlocked: boolean; unlockedAt?: string }>;
  settings: GameSettings;
  lastSavedAt: string;
}

export interface DailyWordState {
  lastPlayedDate: string; // YYYY-MM-DD
  word: string; // 5-letter target word
  clue: string; // Cozy theme clue
  guesses: string[]; // List of 5-letter guesses
  status: 'playing' | 'won' | 'lost';
  hintUsed: boolean;
  revealedIndices: number[]; // indices of letters revealed by hint
  rewardClaimed: boolean;
  goldEarned: number;
}



