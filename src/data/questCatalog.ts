/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quest, QuestCategory, EnergyLevel, TaskDifficulty, TaskHistoryState } from '../types/game';

export interface QuestTemplate {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  energy: EnergyLevel;
  difficulty: TaskDifficulty;
  durationMinutes: string;
  coinReward: number; // 5 (tiny), 10 (small), 15 (growing)
}

export const ALL_QUEST_TEMPLATES: QuestTemplate[] = [
  // ==========================================
  // 1. SELF-CARE
  // ==========================================
  {
    id: 'sc_water_glass',
    title: 'Prepare a fresh glass of water',
    description: 'Pour yourself a crisp glass or mug of water and drink it mindfully at your own pace.',
    category: 'self-care',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'sc_wash_face',
    title: 'Wash your face with cool water',
    description: 'Splash your face with refreshing water or gently pat with a warm washcloth.',
    category: 'self-care',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '2 mins',
    coinReward: 10,
  },
  {
    id: 'sc_brush_teeth',
    title: 'Brush your teeth mindfully',
    description: 'Spend two gentle minutes brushing your teeth to feel fresh and refreshed.',
    category: 'self-care',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '2 mins',
    coinReward: 10,
  },
  {
    id: 'sc_cozy_clothes',
    title: 'Get dressed comfortably',
    description: 'Put on clothes, cozy socks, or a sweater that feels soft and physically comfortable.',
    category: 'self-care',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'sc_relaxing_shower',
    title: 'Take a relaxing shower or wash',
    description: 'Enjoy a warm shower or wash to let tension wash away from your muscles.',
    category: 'self-care',
    energy: 'high',
    difficulty: 'growing',
    durationMinutes: '10 mins',
    coinReward: 15,
  },
  {
    id: 'sc_care_moment',
    title: 'Take a moment to care for yourself',
    description: 'Apply lip balm, hand cream, or simply sit with your hand on your heart for a minute.',
    category: 'self-care',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'sc_nourishing_snack',
    title: 'Enjoy a nourishing snack',
    description: 'Slice an apple, eat a handful of nuts, or prepare something wholesome to fuel your body.',
    category: 'self-care',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '4 mins',
    coinReward: 10,
  },
  {
    id: 'sc_warm_tea',
    title: 'Prepare a warm comforting drink',
    description: 'Brew herbal chamomile, warm lemon water, or your favorite mild tea.',
    category: 'self-care',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },

  // ==========================================
  // 2. REST & RELAXATION
  // ==========================================
  {
    id: 'rr_short_break',
    title: 'Take a short restful break',
    description: 'Step away from what you are doing and allow your mind to pause without any agenda.',
    category: 'rest',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'rr_relaxing_song',
    title: 'Listen to a relaxing song',
    description: 'Put on a gentle instrumental or acoustic song and listen with your eyes softly closed.',
    category: 'rest',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },
  {
    id: 'rr_comfy_sit',
    title: 'Sit somewhere comfortable',
    description: 'Find a soft armchair, bed corner, or sunny carpet spot and relax your posture completely.',
    category: 'rest',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'rr_away_screens',
    title: 'Spend a few minutes away from screens',
    description: 'Place your phone and laptop screen face down for 3 peaceful, notification-free minutes.',
    category: 'rest',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },
  {
    id: 'rr_write_mind',
    title: 'Write down something on your mind',
    description: 'Write down any lingering thought or worry onto a scrap of paper so you can release it.',
    category: 'rest',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '2 mins',
    coinReward: 10,
  },
  {
    id: 'rr_quiet_moment',
    title: 'Enjoy a quiet moment of stillness',
    description: 'Simply be present in your space without feeling pressured to produce or achieve anything.',
    category: 'rest',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'rr_dim_lights',
    title: 'Dim harsh overhead lighting',
    description: 'Switch off glare lamps or turn on a soft bedside lamp to soothe your eyes.',
    category: 'rest',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'rr_deep_rest_5m',
    title: 'Five minutes of quiet recharge',
    description: 'Recline comfortably, close your eyes, and let your body sink into full relaxation.',
    category: 'rest',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '5 mins',
    coinReward: 10,
  },

  // ==========================================
  // 3. PRODUCTIVITY
  // ==========================================
  {
    id: 'pr_organize_area',
    title: 'Organize one small area',
    description: 'Choose a single small surface—a nightstand, coffee table, or desk corner—and tidy it.',
    category: 'productive',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'pr_finish_one_task',
    title: 'Complete one unfinished task',
    description: 'Handle that one 3-minute chore you’ve put off: reply to an email, pay a bill, or file a form.',
    category: 'productive',
    energy: 'high',
    difficulty: 'growing',
    durationMinutes: '8 mins',
    coinReward: 15,
  },
  {
    id: 'pr_prep_tomorrow',
    title: 'Prepare something for tomorrow',
    description: 'Pack your bag, lay out tomorrow’s clothes, or set out your keys to make morning easy.',
    category: 'productive',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '4 mins',
    coinReward: 10,
  },
  {
    id: 'pr_clean_desk',
    title: 'Clean and wipe your workspace desk',
    description: 'Clear empty cups, dust your keyboard, or wipe down your work surface.',
    category: 'productive',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },
  {
    id: 'pr_put_away_items',
    title: 'Put away a few items',
    description: 'Pick up three objects that are out of place and return them to their home.',
    category: 'productive',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'pr_write_priorities',
    title: 'Write down your top priority',
    description: 'Note the single most important or relieving thing you’d like to accomplish today.',
    category: 'productive',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'pr_clear_digital_tabs',
    title: 'Close five unused browser tabs',
    description: 'Review your open tabs and close 5 that are no longer needed to free mental space.',
    category: 'productive',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '2 mins',
    coinReward: 10,
  },
  {
    id: 'pr_tidy_dishes',
    title: 'Wash or rinse one plate or cup',
    description: 'Rinse or wash just one dish sitting in the sink. Keep it low-pressure.',
    category: 'productive',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },

  // ==========================================
  // 4. LEARNING
  // ==========================================
  {
    id: 'lr_read_pages',
    title: 'Read a few pages of a book',
    description: 'Pick up any book, comic, or article and enjoy reading 2 or 3 pages without rush.',
    category: 'learning',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '4 mins',
    coinReward: 10,
  },
  {
    id: 'lr_new_concept',
    title: 'Learn one new concept',
    description: 'Look up an interesting scientific fact, historical event, or definition you wondered about.',
    category: 'learning',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '4 mins',
    coinReward: 10,
  },
  {
    id: 'lr_practice_skill',
    title: 'Practice a skill for five minutes',
    description: 'Spend 5 unhurried minutes on an instrument, language app, code kata, or hobby craft.',
    category: 'learning',
    energy: 'high',
    difficulty: 'growing',
    durationMinutes: '6 mins',
    coinReward: 15,
  },
  {
    id: 'lr_review_notes',
    title: 'Review something you learned',
    description: 'Look over past study notes, bookmarks, or highlights from a book you enjoyed.',
    category: 'learning',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },
  {
    id: 'lr_educational_video',
    title: 'Watch a short educational lesson',
    description: 'Watch a brief 3-5 minute explainer or documentary segment on a topic that intrigues you.',
    category: 'learning',
    energy: 'medium',
    difficulty: 'growing',
    durationMinutes: '5 mins',
    coinReward: 15,
  },
  {
    id: 'lr_curious_word',
    title: 'Look up the origin of a word',
    description: 'Find an unusual or poetic word and read its gentle history and meaning.',
    category: 'learning',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },

  // ==========================================
  // 5. MOVEMENT
  // ==========================================
  {
    id: 'mv_short_walk',
    title: 'Take a short peaceful walk',
    description: 'Walk around your neighborhood, garden, or living area for a few gentle minutes.',
    category: 'movement',
    energy: 'medium',
    difficulty: 'growing',
    durationMinutes: '6 mins',
    coinReward: 15,
  },
  {
    id: 'mv_stretch_gently',
    title: 'Stretch your body gently',
    description: 'Reach high, stretch your sides, roll your shoulders, and loosen tight muscles.',
    category: 'movement',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'mv_move_around',
    title: 'Move around for a few minutes',
    description: 'Stand up, pace the room, shake out your arms and legs, and restore healthy blood flow.',
    category: 'movement',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'mv_outside_time',
    title: 'Spend some time outside',
    description: 'Step outside into the sunlight, feel the temperature, and breathe fresh open air.',
    category: 'movement',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '4 mins',
    coinReward: 10,
  },
  {
    id: 'mv_posture_reset',
    title: 'Reset your posture',
    description: 'Sit up straight, roll your shoulders back, and take a relaxed, supportive breath.',
    category: 'movement',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'mv_wrist_relief',
    title: 'Wrist and finger release',
    description: 'Circle your wrists both ways, gently shake your hands, and relax tight finger joints.',
    category: 'movement',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },

  // ==========================================
  // 6. CREATIVITY
  // ==========================================
  {
    id: 'cr_draw_something',
    title: 'Draw or doodle something small',
    description: 'Grab a pen and sketch a leaf, a warm cup, a cute pet, or loose abstract patterns.',
    category: 'creativity',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },
  {
    id: 'cr_write_paragraph',
    title: 'Write a short creative paragraph',
    description: 'Describe a cozy scene, a dream, a fictional café, or how the autumn sky looks.',
    category: 'creativity',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '4 mins',
    coinReward: 10,
  },
  {
    id: 'cr_creative_photo',
    title: 'Take a creative photograph',
    description: 'Frame a photo of sunlight through a window, a houseplant, or a favorite cozy item.',
    category: 'creativity',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'cr_small_activity',
    title: 'Try a small creative activity',
    description: 'Origami, arranging flowers in a cup, cutting paper shapes, or coloring a small pattern.',
    category: 'creativity',
    energy: 'medium',
    difficulty: 'growing',
    durationMinutes: '5 mins',
    coinReward: 15,
  },
  {
    id: 'cr_haiku',
    title: 'Write a three-line haiku',
    description: 'Compose three simple lines celebrating something quiet in your everyday surroundings.',
    category: 'creativity',
    energy: 'low',
    difficulty: 'small',
    durationMinutes: '2 mins',
    coinReward: 10,
  },

  // ==========================================
  // 7. SOCIAL CONNECTION
  // ==========================================
  {
    id: 'so_send_message',
    title: 'Send a warm message to someone',
    description: 'Text a friend or family member a brief, loving message just to say you are thinking of them.',
    category: 'social',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'so_check_in_friend',
    title: 'Check in with a friend',
    description: 'Ask someone how their week is feeling and genuinely listen to their response.',
    category: 'social',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '3 mins',
    coinReward: 10,
  },
  {
    id: 'so_spend_time',
    title: 'Spend quality time with someone',
    description: 'Share a cup of tea, a walk, or a friendly chat with someone in your home or community.',
    category: 'social',
    energy: 'high',
    difficulty: 'growing',
    durationMinutes: '8 mins',
    coinReward: 15,
  },
  {
    id: 'so_express_appreciation',
    title: 'Express appreciation to someone',
    description: 'Say thank you to a colleague, family member, cashier, or neighbor with genuine warmth.',
    category: 'social',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'so_kind_note',
    title: 'Leave a kind note',
    description: 'Write a sticky note with a cheerful phrase and leave it for a household member or friend.',
    category: 'social',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },

  // ==========================================
  // 8. MINDFULNESS
  // ==========================================
  {
    id: 'mf_slow_breaths',
    title: 'Take a few slow, deep breaths',
    description: 'Inhale gently through your nose for 4 counts, hold softly for 2, and exhale completely.',
    category: 'mindfulness',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'mf_positive_notice',
    title: 'Notice something positive around you',
    description: 'Identify one pleasant detail right now: warm sunlight, birds singing, or a comfortable chair.',
    category: 'mindfulness',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'mf_appreciate_surroundings',
    title: 'Appreciate your surroundings for a moment',
    description: 'Look around your room without judgment. Notice the shelter, colors, and quiet safety.',
    category: 'mindfulness',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '2 mins',
    coinReward: 5,
  },
  {
    id: 'mf_write_gratitude',
    title: 'Write down one thing you are grateful for',
    description: 'Note one specific, simple joy: a warm blanket, a good meal, or a peaceful night’s sleep.',
    category: 'mindfulness',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'mf_five_senses',
    title: 'Five-senses grounding check',
    description: 'Notice 3 things you can see, 2 things you can feel, and 1 sound currently in the room.',
    category: 'mindfulness',
    energy: 'medium',
    difficulty: 'small',
    durationMinutes: '2 mins',
    coinReward: 10,
  },
  {
    id: 'mf_jaw_release',
    title: 'Unclench hands and relax your jaw',
    description: 'Open your palms wide, wiggle your fingers, drop your jaw, and let your brow smooth out.',
    category: 'mindfulness',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
  {
    id: 'mf_feet_grounding',
    title: 'Ground your feet on the floor',
    description: 'Place both soles flat against the floor and feel the sturdy support beneath you for 60 seconds.',
    category: 'mindfulness',
    energy: 'low',
    difficulty: 'tiny',
    durationMinutes: '1 min',
    coinReward: 5,
  },
];

/**
 * Returns 3 daily balanced real-life tasks:
 * - Rotates distinct categories so no near-identical tasks appear on the same day.
 * - Balances difficulty (1 Tiny Step, 1 Small Step, 1 Small/Growing Step).
 * - Avoids recently completed tasks where possible.
 */
export function generateDailyQuests(
  dateSeed: string,
  energyFilter: EnergyLevel | 'all' = 'all',
  history?: TaskHistoryState
): Quest[] {
  let hash = 0;
  for (let i = 0; i < dateSeed.length; i++) {
    hash = (hash * 31 + dateSeed.charCodeAt(i)) & 0x7fffffff;
  }

  // Rotational category combinations across the 8 core categories
  const categoryTrios: QuestCategory[][] = [
    ['self-care', 'productive', 'mindfulness'],
    ['rest', 'movement', 'learning'],
    ['self-care', 'creativity', 'social'],
    ['productive', 'rest', 'movement'],
    ['mindfulness', 'learning', 'self-care'],
    ['movement', 'productive', 'social'],
    ['rest', 'creativity', 'mindfulness'],
    ['self-care', 'learning', 'movement'],
  ];

  const chosenTrio = categoryTrios[hash % categoryTrios.length];
  const targetDifficulties: TaskDifficulty[] = ['tiny', 'small', 'growing'];
  const completedSet = new Set(history?.completedIds || []);
  const pickedIds = new Set<string>();

  return chosenTrio.map((category, index) => {
    // 1. Filter pool by category
    let pool = ALL_QUEST_TEMPLATES.filter((q) => q.category === category);

    // 2. Filter by energy preference if set
    if (energyFilter !== 'all') {
      const energyPool = pool.filter((q) => q.energy === energyFilter);
      if (energyPool.length > 0) pool = energyPool;
    }

    // 3. Prefer matching target difficulty if available
    const desiredDiff = targetDifficulties[index % targetDifficulties.length];
    const diffPool = pool.filter((q) => q.difficulty === desiredDiff);
    const candidates = diffPool.length > 0 ? diffPool : pool;

    // 4. Avoid recently completed if alternatives exist
    const freshCandidates = candidates.filter((q) => !completedSet.has(q.id));
    const finalPool = freshCandidates.length > 0 ? freshCandidates : candidates;

    let itemIndex = Math.abs(hash + index * 17 + 5) % finalPool.length;
    let template = finalPool[itemIndex];

    let attempts = 0;
    while (pickedIds.has(template.id) && attempts < finalPool.length) {
      itemIndex = (itemIndex + 1) % finalPool.length;
      template = finalPool[itemIndex];
      attempts++;
    }
    pickedIds.add(template.id);

    return {
      id: `${template.id}_${dateSeed}`,
      title: template.title,
      description: template.description,
      category: template.category,
      energy: template.energy,
      difficulty: template.difficulty,
      durationMinutes: template.durationMinutes,
      coinReward: template.coinReward,
      completed: false,
    };
  });
}

/**
 * Replaces a quest with an alternative from the same category or a fresh category.
 */
export function getReplacementQuest(
  currentQuest: Quest,
  activeQuests: Quest[],
  energyFilter: EnergyLevel | 'all' = 'all',
  history?: TaskHistoryState
): Quest | null {
  const activeTemplateIds = new Set(
    activeQuests.map((q) => q.id.replace(/_\d{4}-\d{2}-\d{2}(_\d+)?$/, ''))
  );
  const completedSet = new Set(history?.completedIds || []);
  const skippedSet = new Set(history?.skippedIds || []);

  let pool = ALL_QUEST_TEMPLATES.filter(
    (q) => q.category === currentQuest.category && !activeTemplateIds.has(q.id)
  );

  if (energyFilter !== 'all') {
    const energyPool = pool.filter((q) => q.energy === energyFilter);
    if (energyPool.length > 0) pool = energyPool;
  }

  // Filter out recently completed or skipped if possible
  const freshPool = pool.filter((q) => !completedSet.has(q.id) && !skippedSet.has(q.id));
  const usablePool = freshPool.length > 0 ? freshPool : pool.length > 0 ? pool : ALL_QUEST_TEMPLATES;

  if (usablePool.length === 0) return null;

  const randomPick = usablePool[Math.floor(Math.random() * usablePool.length)];
  const todayStr = new Date().toISOString().split('T')[0];

  return {
    id: `${randomPick.id}_${todayStr}_${Date.now()}`,
    title: randomPick.title,
    description: randomPick.description,
    category: randomPick.category,
    energy: randomPick.energy,
    difficulty: randomPick.difficulty,
    durationMinutes: randomPick.durationMinutes,
    coinReward: randomPick.coinReward,
    completed: false,
  };
}

/**
 * Helper to browse all available tasks by category for the optional suggestions browser
 */
export function getAllTemplatesByCategory(category?: QuestCategory): QuestTemplate[] {
  if (!category) return ALL_QUEST_TEMPLATES;
  return ALL_QUEST_TEMPLATES.filter((t) => t.category === category);
}
