/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Customer } from '../types/game';

export interface CustomerChallenge {
  greeting: string;
  challengeTitle: string;
  challengeDescription: string;
  challengeDurationMinutes: number;
  successRewardGold: number;
  consolationRewardGold: number;
}

export interface CustomerTemplate {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatarColor: string;
  hairColor: string;
  shirtColor: string;
  accessory: 'glasses' | 'hat' | 'scarf' | 'book' | 'flower' | 'mug';
  challenges: CustomerChallenge[];
}

export const CUSTOMER_TEMPLATES: CustomerTemplate[] = [
  {
    id: 'mina_student',
    name: 'Mina',
    title: 'The Inquisitive Student',
    bio: 'Always carries sticky notes and a warm notebook. Loves studying in peaceful corners.',
    avatarColor: '#F5D3B3',
    hairColor: '#4A3326',
    shirtColor: '#4A7C99',
    accessory: 'glasses',
    challenges: [
      {
        greeting: '“Hey there! I am tackling my flashcards today. Care to do a quick five-minute study session together?”',
        challengeTitle: 'Five-Minute Focus Session',
        challengeDescription: 'Spend just 5 focused minutes studying, reviewing notes, or learning something new in real life.',
        challengeDurationMinutes: 5,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“My desk is covered in sticky notes! Could you organize three notes or study materials with me?”',
        challengeTitle: 'Tidy Study Notes & Desk',
        challengeDescription: 'Stack, file, or recycle 3 loose study notes, receipts, or tabs from your workspace.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Explaining an idea in simple words helps it stick. Would you write down one key takeaway from your week?”',
        challengeTitle: 'Summarize One Insight',
        challengeDescription: 'Jot down one interesting fact, skill, or realization you learned recently.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'theo_gardener',
    name: 'Theo',
    title: 'The Town Gardener',
    bio: 'Has soil under his fingernails and a pocketful of sunflower seeds.',
    avatarColor: '#E6C2A0',
    hairColor: '#784723',
    shirtColor: '#588A53',
    accessory: 'hat',
    challenges: [
      {
        greeting: '“Good morning! Beautiful weather today. Could you tidy up five little items around your room or desk?”',
        challengeTitle: 'Tidy Five Small Items',
        challengeDescription: 'Pick up 5 small things out of place and put them back where they belong.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Plants need love just like we do! Give a thirsty potted plant or garden flower a drink of water.”',
        challengeTitle: 'Water a Plant or Flower',
        challengeDescription: 'Check a houseplant, garden bed, or tree outside and give it fresh water.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“A clean patio makes the whole garden glow. Wipe down one small surface or tabletop with me!”',
        challengeTitle: 'Wipe Down One Surface',
        challengeDescription: 'Use a damp cloth or wipe to clean one tabletop, counter, or desk surface.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'lila_booklover',
    name: 'Lila',
    title: 'The Book Lover',
    bio: 'Devours cozy mystery novels and knows the best teas to pair with chapters.',
    avatarColor: '#F2D5C4',
    hairColor: '#A85A32',
    shirtColor: '#A65B7A',
    accessory: 'book',
    challenges: [
      {
        greeting: '“Hello friend! I just started a wonderful novel. Let’s read just one single page of anything today!”',
        challengeTitle: 'Read One Page',
        challengeDescription: 'Open any book, magazine, or article and read a single page from start to finish.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Words can be so comforting. Write down one quote, song lyric, or sentence that makes you smile.”',
        challengeTitle: 'Note an Inspiring Quote',
        challengeDescription: 'Write down a sentence from a book, friend, or song that brings you a sense of calm.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“A cozy reading nook makes all the difference. Straighten three books or magazines on a shelf or table.”',
        challengeTitle: 'Arrange Reading Corner',
        challengeDescription: 'Neatly align a few books, magazines, or reading materials in your room.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'finn_traveler',
    name: 'Finn',
    title: 'The Sleepy Traveler',
    bio: 'Backpacker exploring cozy hamlets. Often stretches beneath the shade of the apple tree.',
    avatarColor: '#DFBFA2',
    hairColor: '#362D26',
    shirtColor: '#D97D45',
    accessory: 'scarf',
    challenges: [
      {
        greeting: '“Yawn... good day. My shoulders are stiff from walking. Before you go, could you take a two-minute stretch with me?”',
        challengeTitle: 'Two-Minute Body Stretch',
        challengeDescription: 'Roll your shoulders, reach toward the sky, and gently stretch your back for 2 minutes.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Fresh air clears the mind faster than anything. Step near an open window or outside for 3 deep breaths.”',
        challengeTitle: 'Fresh Air Reset',
        challengeDescription: 'Open a door or window and breathe in fresh outdoor air for three calm breaths.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“A traveler always keeps their pack tidy! Check your backpack or pocket and clear out 2 old wrappers or receipts.”',
        challengeTitle: 'Tidy Your Bag or Pockets',
        challengeDescription: 'Remove 2 old receipts, wrappers, or clutter items from your everyday bag.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'june_artist',
    name: 'June',
    title: 'The Town Artist',
    bio: 'Carries charcoal pencils and captures morning light across the meadow roofs.',
    avatarColor: '#E8C5A8',
    hairColor: '#2B2B36',
    shirtColor: '#8062A8',
    accessory: 'flower',
    challenges: [
      {
        greeting: '“Inspiration strikes in the quietest moments! Can you jot down or sketch one tiny idea today?”',
        challengeTitle: 'Write Down One Idea',
        challengeDescription: 'Put one idea, doodle, or creative thought onto paper or into your notes app.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Colors change how we feel! Look around your room and find something with your favorite color.”',
        challengeTitle: 'Spot Your Favorite Color',
        challengeDescription: 'Find an object with a soothing color and take 30 seconds to appreciate it.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Creative spaces flourish when uncluttered! Put away three craft, pen, or office supplies.”',
        challengeTitle: 'Organize Three Art Supplies',
        challengeDescription: 'Cap pens, align notebooks, or put away 3 tools on your workspace.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'rowan_regular',
    name: 'Rowan',
    title: 'The Café Regular',
    bio: 'Sits by the sunny window seat every afternoon sipping black drip coffee.',
    avatarColor: '#DEBA9B',
    hairColor: '#6B7280',
    shirtColor: '#3F5B46',
    accessory: 'mug',
    challenges: [
      {
        greeting: '“Warm greetings. We all have that one thing we’ve postponed. Could you take just one tiny step toward it today?”',
        challengeTitle: 'One Small Proactive Step',
        challengeDescription: 'Take a single small step on a personal task or chore you’ve been thinking about.',
        challengeDurationMinutes: 5,
        successRewardGold: 25,
        consolationRewardGold: 5,
      },
      {
        greeting: '“A clean mug warms the soul. Wash or rinse your favorite mug or glass and set it to dry.”',
        challengeTitle: 'Rinse Your Favorite Mug',
        challengeDescription: 'Rinse or wash a mug or cup sitting by your desk or sink.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Peace and quiet are underrated. Silence your phone notifications for 10 tranquil minutes.”',
        challengeTitle: 'Ten Minutes of Calm',
        challengeDescription: 'Turn notifications to silent or Do Not Disturb for 10 minutes of peaceful focus.',
        challengeDurationMinutes: 10,
        successRewardGold: 25,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'oliver_baker',
    name: 'Oliver',
    title: 'The Village Baker',
    bio: 'Bakes golden sourdough loaves and always reminds folks to stay hydrated.',
    avatarColor: '#F5DCBE',
    hairColor: '#B08852',
    shirtColor: '#C49A45',
    accessory: 'hat',
    challenges: [
      {
        greeting: '“Ah, what a morning! The ovens are warm. First thing first: drink a fresh, tall glass of cool water!”',
        challengeTitle: 'Refreshing Glass of Water',
        challengeDescription: 'Pour yourself a cool glass of water and drink it mindfully.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Baking requires good energy! Prepare a healthy snack like sliced fruit, nuts, or warm toast.”',
        challengeTitle: 'Prepare a Mindful Snack',
        challengeDescription: 'Nourish your body with a healthy, wholesome snack or warm beverage.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Clean countertops make baking a joy. Wipe down one kitchen counter or table spot!”',
        challengeTitle: 'Clean One Table Surface',
        challengeDescription: 'Wipe away crumbs or dust from one tabletop or food prep surface.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'chloe_musician',
    name: 'Chloe',
    title: 'The Wandering Musician',
    bio: 'Plays soft acoustic guitar on the café porch and values mindful listening.',
    avatarColor: '#E2BD9E',
    hairColor: '#5C3826',
    shirtColor: '#4A6B82',
    accessory: 'scarf',
    challenges: [
      {
        greeting: '“Music reminds us to pause. Would you rest your eyes and listen to a favorite song or quiet sound for three minutes?”',
        challengeTitle: 'Three Minutes of Mindful Rest',
        challengeDescription: 'Close your eyes or listen to a gentle piece of music for 3 peaceful minutes.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Musicians rely on slow breathing before playing. Take four slow, peaceful breaths with me.”',
        challengeTitle: 'Four Deep Breaths Cycle',
        challengeDescription: 'Inhale gently for 4 counts, hold softly for 2, and exhale slowly for 4 counts.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Humming or singing a favorite tune lowers tension. Hum a pleasant melody to yourself for a minute!”',
        challengeTitle: 'Hum a Soothing Melody',
        challengeDescription: 'Hum or sing a gentle melody that puts you in good spirits.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'kai_tea',
    name: 'Kai',
    title: 'The Herbalist',
    bio: 'Blends dried mint and chamomile, always reminding neighbors to stay hydrated.',
    avatarColor: '#E2BF9F',
    hairColor: '#242426',
    shirtColor: '#366458',
    accessory: 'mug',
    challenges: [
      {
        greeting: '“A cup of warm tea or water works wonders for a tired mind. Would you enjoy a calm hydration pause with me?”',
        challengeTitle: 'Mindful Tea or Water Pause',
        challengeDescription: 'Brew a warm herbal tea or pour a fresh glass of water and drink slowly.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Fresh water in a clean bottle keeps your energy steady. Give your water bottle or cup a quick rinse!”',
        challengeTitle: 'Clean Hydration Bottle',
        challengeDescription: 'Rinse and fill your everyday water cup or bottle with crisp water.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Take three slow sips without rushing or looking at notifications. Feel the warmth settle in.”',
        challengeTitle: 'Savor Three Warm Sips',
        challengeDescription: 'Pause for 1 minute and take three warm, unhurried sips of your drink.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'aria_flutist',
    name: 'Aria',
    title: 'The Forest Flutist',
    bio: 'Listens to wind through the pines and hums gentle acoustic melodies.',
    avatarColor: '#F5D8C4',
    hairColor: '#B57438',
    shirtColor: '#9C6F9E',
    accessory: 'flower',
    challenges: [
      {
        greeting: '“Soft melodies help our minds unwind. Could you listen to one soothing instrumental song today?”',
        challengeTitle: 'Listen to One Calm Song',
        challengeDescription: 'Put on a favorite peaceful instrumental, acoustic, or ambient track.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Let the ambient room sound wash over you. Close your eyes for sixty peaceful seconds.”',
        challengeTitle: '60-Second Eyes-Closed Rest',
        challengeDescription: 'Close your eyes, let your shoulders drop, and listen to the gentle room ambiance.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Shoulders creep up when we concentrate! Drop your shoulders and gently roll your neck.”',
        challengeTitle: 'Gentle Neck & Jaw Release',
        challengeDescription: 'Gently drop your jaw, circle your neck, and release trapped upper body tension.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'sam_carpenter',
    name: 'Sam',
    title: 'The Village Crafter',
    bio: 'Carves cedar wind chimes and birdhouses on the sunlit meadow porch.',
    avatarColor: '#D8A882',
    hairColor: '#4E3A2C',
    shirtColor: '#8C5A38',
    accessory: 'hat',
    challenges: [
      {
        greeting: '“A tidy bench makes crafting a joy! Can you align or organize three items on your workspace?”',
        challengeTitle: 'Untangle or Align Three Desk Items',
        challengeDescription: 'Straighten cords, align notebooks or tools, or tuck in your chair neatly.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Notice something in your room that needs a quick fix? Write it down so you can handle it when you’re ready.”',
        challengeTitle: 'Write Down One Small Fix',
        challengeDescription: 'Jot down one tiny thing in your home or desk you’d like to fix or tidy later.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Dust settles quietly. Use a cloth or napkin to wipe one shelf or tabletop clean with me!”',
        challengeTitle: 'Wipe or Dust One Small Shelf',
        challengeDescription: 'Use a damp cloth or tissue to wipe dust off a shelf, stand, or windowsill.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'nora_botanist',
    name: 'Nora',
    title: 'The Meadow Botanist',
    bio: 'Draws wild ferns and presses colorful autumn clover in vintage journals.',
    avatarColor: '#F9DFCF',
    hairColor: '#1F1E24',
    shirtColor: '#52794D',
    accessory: 'book',
    challenges: [
      {
        greeting: '“Nature has so many quiet wonders. Spot three natural things around you right now—a leaf, cloud, or wood grain.”',
        challengeTitle: 'Notice Three Natural Things',
        challengeDescription: 'Spot 3 natural things around you—a houseplant, cloud shape, leaf, or wood grain.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Fresh outdoor air resets our energy. Step outside or open a window to feel the morning breeze.”',
        challengeTitle: 'Step Near an Open Window',
        challengeDescription: 'Step out onto a balcony, porch, or open window to check the outdoor air.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Houseplants love a little gentle attention. Check their soil or wipe a dusty leaf.”',
        challengeTitle: 'Mist or Tend to a Houseplant',
        challengeDescription: 'Check a plant’s soil moisture, remove a dry leaf, or mist the leaves gently.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'leo_stargazer',
    name: 'Leo',
    title: 'The Stargazer',
    bio: 'Keeps astronomy star maps and drinks peppermint tea while watching constellations.',
    avatarColor: '#E8C1A0',
    hairColor: '#584234',
    shirtColor: '#3A4D6B',
    accessory: 'glasses',
    challenges: [
      {
        greeting: '“Looking far away lets the eyes recover from glowing screens. Look at the furthest visible horizon point for two minutes.”',
        challengeTitle: 'Two-Minute Distant Horizon Focus',
        challengeDescription: 'Look through a window at the furthest point on the horizon to relax your eye muscles.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Gratitude grounds the heart like steady stars. Note down three small things you are thankful for today.”',
        challengeTitle: 'Write Three Quiet Gratitudes',
        challengeDescription: 'Jot down 3 simple, gentle things that brought you comfort, relief, or a smile today.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Screens are bright! Dim your phone or monitor brightness by one notch to ease eye strain.”',
        challengeTitle: 'Gentle Screen Dimming',
        challengeDescription: 'Lower your display brightness slightly or enable a warm night-light filter.',
        challengeDurationMinutes: 1,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
  {
    id: 'yuki_soupmaker',
    name: 'Yuki',
    title: 'The Cozy Cook',
    bio: 'Simmers comforting vegetable broths and believes a hot meal can warm any weary day.',
    avatarColor: '#F3D2B8',
    hairColor: '#362E2B',
    shirtColor: '#A45D48',
    accessory: 'scarf',
    challenges: [
      {
        greeting: '“A nourishing bite gives gentle fuel. Enjoy a piece of fruit, raw veggies, or a wholesome snack!”',
        challengeTitle: 'Eat a Nourishing Snack',
        challengeDescription: 'Nourish yourself with a fresh fruit, handful of nuts, or wholesome healthy snack.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“A clean prep space makes cooking peaceful. Clear two dishes and wipe your meal prep area.”',
        challengeTitle: 'Clear and Wipe Prep Area',
        challengeDescription: 'Put away two bowls or cups and wipe down a counter or table surface.',
        challengeDurationMinutes: 3,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
      {
        greeting: '“Warm water or broth is wonderfully soothing. Prepare a warm mug to sip while resting.”',
        challengeTitle: 'Prepare a Warm Nourishing Mug',
        challengeDescription: 'Warm up a mug of water, broth, or mild tea to comfort your stomach.',
        challengeDurationMinutes: 2,
        successRewardGold: 20,
        consolationRewardGold: 5,
      },
    ],
  },
];

export function generateDailyCustomers(dateSeed: string): Customer[] {
  // Deterministic pick of 3 distinct customers based on date string
  let hash = 0;
  for (let i = 0; i < dateSeed.length; i++) {
    hash = (hash * 37 + dateSeed.charCodeAt(i)) & 0x7fffffff;
  }

  const indices: number[] = [];
  const total = CUSTOMER_TEMPLATES.length;

  for (let i = 0; i < 3; i++) {
    let nextIndex = (hash + i * 3) % total;
    while (indices.includes(nextIndex)) {
      nextIndex = (nextIndex + 1) % total;
    }
    indices.push(nextIndex);
  }

  // End of local calendar day timestamp (23:59:59)
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);
  const deadlineTimestamp = endOfDay.getTime();

  return indices.map((idx, orderIdx) => {
    const tmpl = CUSTOMER_TEMPLATES[idx];
    // Dynamically rotate customer challenges based on dateSeed and order
    const challengeIdx = Math.abs(hash + orderIdx * 7) % tmpl.challenges.length;
    const challenge = tmpl.challenges[challengeIdx];

    return {
      id: `${tmpl.id}_${dateSeed}`,
      name: tmpl.name,
      title: tmpl.title,
      bio: tmpl.bio,
      avatarColor: tmpl.avatarColor,
      hairColor: tmpl.hairColor,
      shirtColor: tmpl.shirtColor,
      accessory: tmpl.accessory,
      greeting: challenge.greeting,
      challengeTitle: challenge.challengeTitle,
      challengeDescription: challenge.challengeDescription,
      challengeDurationMinutes: challenge.challengeDurationMinutes,
      successRewardGold: challenge.successRewardGold,
      consolationRewardGold: challenge.consolationRewardGold,
      status: 'available',
      deadlineTimestamp,
    };
  });
}
