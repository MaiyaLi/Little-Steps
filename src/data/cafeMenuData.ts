/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MenuCategory =
  | 'coffee'
  | 'tea'
  | 'drinks'
  | 'breakfast'
  | 'meals'
  | 'bakery'
  | 'desserts'
  | 'specials';

export type PrepStation =
  | 'espresso_bar'
  | 'tea_station'
  | 'blender_beverage'
  | 'kitchen_griddle'
  | 'kitchen_stove'
  | 'bakery_case'
  | 'dessert_chiller';

export type CafeServingModel =
  | 'cup_coffee'
  | 'cup_latte'
  | 'glass_iced'
  | 'teapot_cup'
  | 'mug_cocoa'
  | 'glass_smoothie'
  | 'plate_toast'
  | 'plate_sandwich'
  | 'plate_pancakes'
  | 'plate_waffle'
  | 'bowl_pasta'
  | 'bowl_rice'
  | 'bowl_salad'
  | 'plate_fries'
  | 'basket_croissant'
  | 'plate_muffin'
  | 'plate_cookie'
  | 'plate_doughnut'
  | 'plate_cheesecake'
  | 'plate_brownie'
  | 'cup_sundae'
  | 'cup_pudding'
  | 'special_sakura'
  | 'special_pumpkin';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number; // Gold earned
  requiredPhase: number; // Café Interior Phase (1 to 8)
  prepStation: PrepStation;
  servingModel: CafeServingModel;
  tag: string;
  icon: string;
}

export const MENU_CATEGORY_INFO: Record<
  MenuCategory,
  { name: string; icon: string; description: string; color: string }
> = {
  coffee: {
    name: 'Artisan Coffee',
    icon: '☕',
    description: 'Freshly ground espresso roasts, velvety lattes, and slow-steeped cold brews.',
    color: '#8A532A',
  },
  tea: {
    name: 'Herbal & Milk Tea',
    icon: '🍵',
    description: 'Fragrant loose leaf pots, Japanese matcha lattes, and fruit-infused iced teas.',
    color: '#4B7B4B',
  },
  drinks: {
    name: 'Refreshing Drinks',
    icon: '🥤',
    description: 'Rich hot cocoa, creamy strawberry milk, crushed berry smoothies, and mint lemonades.',
    color: '#C45D7E',
  },
  breakfast: {
    name: 'Morning Breakfast',
    icon: '🥞',
    description: 'Golden butter toast, egg & avocado plates, fluffy berry pancakes, and crisp waffles.',
    color: '#D48828',
  },
  meals: {
    name: 'Savory Meals & Snacks',
    icon: '🍝',
    description: 'Creamy tomato basil pasta, herb chicken rice bowls, harvest salads, and seasoned fries.',
    color: '#B84A39',
  },
  bakery: {
    name: 'Artisan Bakery',
    icon: '🥐',
    description: 'Warm sourdough loaves, flaky butter croissants, blueberry muffins, and cinnamon doughnuts.',
    color: '#B57835',
  },
  desserts: {
    name: 'Sweet Desserts',
    icon: '🍰',
    description: 'New York baked cheesecake, fudgy cocoa brownies, fruit tartlets, and caramel pudding.',
    color: '#9C4E80',
  },
  specials: {
    name: 'Seasonal Specials',
    icon: '✨',
    description: 'Rotating seasonal specials celebrated by visitors, from sakura lattes to spiced pumpkin.',
    color: '#4C6E8D',
  },
};

export const CAFE_MENU_ITEMS: MenuItem[] = [
  // ================= COFFEE (8 items) =================
  {
    id: 'espresso_solo',
    name: 'Single Origin Espresso',
    category: 'coffee',
    description: 'Rich, concentrated shot of dark roast espresso crowned with golden crema.',
    price: 8,
    requiredPhase: 1,
    prepStation: 'espresso_bar',
    servingModel: 'cup_coffee',
    tag: 'Classic',
    icon: '☕',
  },
  {
    id: 'americano',
    name: 'Morning Americano',
    category: 'coffee',
    description: 'Double espresso poured over hot spring water with a smooth, crisp finish.',
    price: 10,
    requiredPhase: 1,
    prepStation: 'espresso_bar',
    servingModel: 'cup_coffee',
    tag: 'Starter',
    icon: '☕',
  },
  {
    id: 'classic_cappuccino',
    name: 'Velvet Cappuccino',
    category: 'coffee',
    description: 'Equal parts bold espresso, steamed whole milk, and dense silky microfoam.',
    price: 14,
    requiredPhase: 2,
    prepStation: 'espresso_bar',
    servingModel: 'cup_latte',
    tag: 'Popular',
    icon: '☕',
  },
  {
    id: 'vanilla_latte',
    name: 'Vanilla Bean Latte',
    category: 'coffee',
    description: 'Smooth espresso blended with Madagascar vanilla syrup and creamy steamed milk.',
    price: 16,
    requiredPhase: 3,
    prepStation: 'espresso_bar',
    servingModel: 'cup_latte',
    tag: 'Sweet',
    icon: '☕',
  },
  {
    id: 'mocha_delight',
    name: 'Dark Cocoa Mocha',
    category: 'coffee',
    description: 'Dutch dark chocolate ganache melted into hot espresso and finished with cream.',
    price: 18,
    requiredPhase: 4,
    prepStation: 'espresso_bar',
    servingModel: 'cup_latte',
    tag: 'Indulgent',
    icon: '☕',
  },
  {
    id: 'iced_caramel_latte',
    name: 'Iced Caramel Macchiato',
    category: 'coffee',
    description: 'Chilled milk and vanilla poured over ice, marked with espresso and salted caramel drizzle.',
    price: 18,
    requiredPhase: 5,
    prepStation: 'espresso_bar',
    servingModel: 'glass_iced',
    tag: 'Chilled',
    icon: '🧊',
  },
  {
    id: 'cold_brew',
    name: '18-Hour Slow Cold Brew',
    category: 'coffee',
    description: 'Steeped overnight in cold filtered water for an ultra-smooth, low-acidity brew.',
    price: 20,
    requiredPhase: 6,
    prepStation: 'espresso_bar',
    servingModel: 'glass_iced',
    tag: 'Artisan',
    icon: '🧊',
  },
  {
    id: 'spiced_cinnamon_latte',
    name: 'Cinnamon Bark Latte',
    category: 'coffee',
    description: 'Espresso steeped with freshly ground cinnamon quills and brown sugar foam.',
    price: 22,
    requiredPhase: 7,
    prepStation: 'espresso_bar',
    servingModel: 'cup_latte',
    tag: 'Signature',
    icon: '☕',
  },

  // ================= TEA (6 items) =================
  {
    id: 'earl_grey_pot',
    name: 'Classic Earl Grey',
    category: 'tea',
    description: 'Organic black tea scented with cold-pressed Italian bergamot oil.',
    price: 10,
    requiredPhase: 1,
    prepStation: 'tea_station',
    servingModel: 'teapot_cup',
    tag: 'Aromatic',
    icon: '🫖',
  },
  {
    id: 'jasmine_green_tea',
    name: 'Blossom Jasmine Green',
    category: 'tea',
    description: 'Delicate high-mountain green tea infused with freshly plucked night-blooming jasmine.',
    price: 12,
    requiredPhase: 2,
    prepStation: 'tea_station',
    servingModel: 'teapot_cup',
    tag: 'Floral',
    icon: '🍵',
  },
  {
    id: 'cozy_milk_tea',
    name: 'Hearth Brown Sugar Milk Tea',
    category: 'tea',
    description: 'Assam black tea brewed strong with brown sugar caramel and warm oat milk.',
    price: 16,
    requiredPhase: 3,
    prepStation: 'tea_station',
    servingModel: 'cup_latte',
    tag: 'Comfort',
    icon: '🧋',
  },
  {
    id: 'matcha_latte',
    name: 'Ceremonial Uji Matcha Latte',
    category: 'tea',
    description: 'Vibrant shade-grown green tea powder whisked into warm frothy milk.',
    price: 18,
    requiredPhase: 4,
    prepStation: 'tea_station',
    servingModel: 'cup_latte',
    tag: 'Green',
    icon: '🍵',
  },
  {
    id: 'honey_citrus_tea',
    name: 'Wildflower Honey Lemon Tea',
    category: 'tea',
    description: 'Steeped herbal chamomile infused with local raw honey and fresh Meyer lemon.',
    price: 15,
    requiredPhase: 5,
    prepStation: 'tea_station',
    servingModel: 'teapot_cup',
    tag: 'Soothing',
    icon: '🍋',
  },
  {
    id: 'iced_peach_tea',
    name: 'Iced White Peach Tea',
    category: 'tea',
    description: 'Crisp black tea shaken with sweet peach puree and mint leaves over crushed ice.',
    price: 17,
    requiredPhase: 6,
    prepStation: 'tea_station',
    servingModel: 'glass_iced',
    tag: 'Refreshing',
    icon: '🍑',
  },

  // ================= NON-COFFEE DRINKS (5 items) =================
  {
    id: 'rich_hot_chocolate',
    name: 'Velvet Hot Chocolate',
    category: 'drinks',
    description: 'Melted Belgian chocolate whisked with creamy whole milk and topped with toasted marshmallow.',
    price: 12,
    requiredPhase: 1,
    prepStation: 'blender_beverage',
    servingModel: 'mug_cocoa',
    tag: 'Cozy',
    icon: '🍫',
  },
  {
    id: 'strawberry_milk',
    name: 'Fresh Strawberry Milk',
    category: 'drinks',
    description: 'House-made macerated strawberry compote swirled with fresh chilled farm milk.',
    price: 15,
    requiredPhase: 2,
    prepStation: 'blender_beverage',
    servingModel: 'glass_iced',
    tag: 'Sweet',
    icon: '🍓',
  },
  {
    id: 'berry_smoothie',
    name: 'Wild Berry Sunrise Smoothie',
    category: 'drinks',
    description: 'Blended blackberries, strawberries, Greek yogurt, and a touch of golden honey.',
    price: 18,
    requiredPhase: 4,
    prepStation: 'blender_beverage',
    servingModel: 'glass_smoothie',
    tag: 'Vibrant',
    icon: '🫐',
  },
  {
    id: 'mint_lemonade',
    name: 'Sparkling Mint Lemonade',
    category: 'drinks',
    description: 'Freshly squeezed lemons, crushed garden mint, and sparkling mineral water.',
    price: 15,
    requiredPhase: 5,
    prepStation: 'blender_beverage',
    servingModel: 'glass_iced',
    tag: 'Sparkling',
    icon: '🍋',
  },
  {
    id: 'mango_peach_fizz',
    name: 'Mango Sunset Fizz',
    category: 'drinks',
    description: 'Sweet Alphonso mango puree with peach nectar and effervescent soda water.',
    price: 17,
    requiredPhase: 7,
    prepStation: 'blender_beverage',
    servingModel: 'glass_smoothie',
    tag: 'Tropical',
    icon: '🥭',
  },

  // ================= BREAKFAST (5 items) =================
  {
    id: 'butter_toast',
    name: 'Artisan Butter Toast',
    category: 'breakfast',
    description: 'Thick toasted brioche bread served with whipped cultured butter and berry jam.',
    price: 10,
    requiredPhase: 1,
    prepStation: 'kitchen_griddle',
    servingModel: 'plate_toast',
    tag: 'Morning',
    icon: '🍞',
  },
  {
    id: 'sunrise_sandwich',
    name: 'Sunrise Egg & Avocado Sandwich',
    category: 'breakfast',
    description: 'Fluffy folded farm eggs, sharp cheddar, and ripe avocado on toasted multigrain sourdough.',
    price: 18,
    requiredPhase: 3,
    prepStation: 'kitchen_griddle',
    servingModel: 'plate_sandwich',
    tag: 'Savory',
    icon: '🥪',
  },
  {
    id: 'fluffy_pancakes',
    name: 'Buttermilk Berry Pancakes',
    category: 'breakfast',
    description: 'A warm stack of three golden pancakes topped with butter, maple syrup, and wild blueberries.',
    price: 22,
    requiredPhase: 4,
    prepStation: 'kitchen_griddle',
    servingModel: 'plate_pancakes',
    tag: 'Favorite',
    icon: '🥞',
  },
  {
    id: 'belgian_waffle',
    name: 'Golden Belgian Honey Waffle',
    category: 'breakfast',
    description: 'Deep pearl-sugar Belgian waffle served with strawberry slices and clover honey.',
    price: 22,
    requiredPhase: 5,
    prepStation: 'kitchen_griddle',
    servingModel: 'plate_waffle',
    tag: 'Crisp',
    icon: '🧇',
  },
  {
    id: 'scramble_platter',
    name: 'Harvest Scramble Platter',
    category: 'breakfast',
    description: 'Herb-scrambled eggs with roasted cherry tomatoes, sautéed spinach, and warm country bread.',
    price: 26,
    requiredPhase: 6,
    prepStation: 'kitchen_griddle',
    servingModel: 'plate_sandwich',
    tag: 'Hearty',
    icon: '🍳',
  },

  // ================= MEALS & SNACKS (5 items) =================
  {
    id: 'tomato_basil_pasta',
    name: 'Creamy Tomato Basil Penne',
    category: 'meals',
    description: 'Al dente penne tossed in slow-simmered San Marzano tomatoes, cream, and garden basil.',
    price: 24,
    requiredPhase: 3,
    prepStation: 'kitchen_stove',
    servingModel: 'bowl_pasta',
    tag: 'Warm Meal',
    icon: '🍝',
  },
  {
    id: 'herb_chicken_rice',
    name: 'Rosemary Herb Rice Bowl',
    category: 'meals',
    description: 'Steamed jasmine rice crowned with tender roasted herbs, sweet corn, and sesame drizzle.',
    price: 26,
    requiredPhase: 4,
    prepStation: 'kitchen_stove',
    servingModel: 'bowl_rice',
    tag: 'Comforting',
    icon: '🍚',
  },
  {
    id: 'garden_salad',
    name: 'Meadow Garden Salad Bowl',
    category: 'meals',
    description: 'Crisp butter lettuce, cucumbers, radishes, sunflower seeds, and light citrus dressing.',
    price: 18,
    requiredPhase: 5,
    prepStation: 'kitchen_stove',
    servingModel: 'bowl_salad',
    tag: 'Fresh',
    icon: '🥗',
  },
  {
    id: 'pesto_veggie_wrap',
    name: 'Toasted Veggie Pesto Wrap',
    category: 'meals',
    description: 'Grilled zucchini, bell peppers, mozzarella, and basil pesto wrapped in a warm flatbread.',
    price: 20,
    requiredPhase: 6,
    prepStation: 'kitchen_stove',
    servingModel: 'plate_sandwich',
    tag: 'Toasted',
    icon: '🌯',
  },
  {
    id: 'crispy_herb_fries',
    name: 'Crispy Fries with Garlic Herb Mayo',
    category: 'meals',
    description: 'Hand-cut russet potatoes fried golden, tossed in rosemary sea salt and served warm.',
    price: 16,
    requiredPhase: 7,
    prepStation: 'kitchen_stove',
    servingModel: 'plate_fries',
    tag: 'Snack',
    icon: '🍟',
  },

  // ================= BAKERY (6 items) =================
  {
    id: 'butter_croissant',
    name: 'Flaky Butter Croissant',
    category: 'bakery',
    description: 'Traditional laminated pastry with seventy-two buttery, honey-golden crisp layers.',
    price: 12,
    requiredPhase: 1,
    prepStation: 'bakery_case',
    servingModel: 'basket_croissant',
    tag: 'French',
    icon: '🥐',
  },
  {
    id: 'blueberry_muffin',
    name: 'Blueberry Streusel Muffin',
    category: 'bakery',
    description: 'Soft bakery muffin bursting with whole blue mountain berries and brown sugar streusel.',
    price: 12,
    requiredPhase: 2,
    prepStation: 'bakery_case',
    servingModel: 'plate_muffin',
    tag: 'Bakeshop',
    icon: '🧁',
  },
  {
    id: 'chocolate_chip_cookie',
    name: 'Chewy Sea Salt Choc-Cookie',
    category: 'bakery',
    description: 'Freshly baked chocolate chunk cookie with gooey melted center and flaky salt.',
    price: 10,
    requiredPhase: 2,
    prepStation: 'bakery_case',
    servingModel: 'plate_cookie',
    tag: 'Sweet Snack',
    icon: '🍪',
  },
  {
    id: 'cinnamon_doughnut',
    name: 'Warm Cinnamon Sugar Doughnut',
    category: 'bakery',
    description: 'Fluffy yeast doughnut rolled fresh in fragrant Ceylon cinnamon and superfine sugar.',
    price: 10,
    requiredPhase: 1,
    prepStation: 'bakery_case',
    servingModel: 'plate_doughnut',
    tag: 'Heritage',
    icon: '🍩',
  },
  {
    id: 'strawberry_scone',
    name: 'Glazed Strawberry Scone',
    category: 'bakery',
    description: 'Tender cream scone folded with dried strawberries and topped with vanilla drizzle.',
    price: 14,
    requiredPhase: 5,
    prepStation: 'bakery_case',
    servingModel: 'plate_muffin',
    tag: 'Teatime',
    icon: '🍓',
  },
  {
    id: 'artisan_sourdough',
    name: 'Country Sourdough Loaf',
    category: 'bakery',
    description: 'Whole round loaf with blistered caramelized crust and open, airy sourdough crumb.',
    price: 20,
    requiredPhase: 7,
    prepStation: 'bakery_case',
    servingModel: 'basket_croissant',
    tag: 'Loaf',
    icon: '🥖',
  },

  // ================= DESSERTS (5 items) =================
  {
    id: 'ny_cheesecake',
    name: 'Classic New York Cheesecake',
    category: 'desserts',
    description: 'Velvety baked cream cheese on a buttery graham crust, topped with raspberry coulis.',
    price: 20,
    requiredPhase: 3,
    prepStation: 'dessert_chiller',
    servingModel: 'plate_cheesecake',
    tag: 'Silky',
    icon: '🍰',
  },
  {
    id: 'cocoa_brownie',
    name: 'Fudgy Dark Cocoa Brownie',
    category: 'desserts',
    description: 'Dense, intensely chocolatey brownie with cracked shiny crust and molten cocoa chunks.',
    price: 16,
    requiredPhase: 4,
    prepStation: 'dessert_chiller',
    servingModel: 'plate_brownie',
    tag: 'Decadent',
    icon: '🍫',
  },
  {
    id: 'vanilla_sundae',
    name: 'Vanilla Bean Sundae Glass',
    category: 'desserts',
    description: 'Double scoop of churned Madagascar vanilla ice cream with warm fudge and a waffle wafer.',
    price: 18,
    requiredPhase: 5,
    prepStation: 'dessert_chiller',
    servingModel: 'cup_sundae',
    tag: 'Cool',
    icon: '🍨',
  },
  {
    id: 'caramel_pudding',
    name: 'Japanese Silky Caramel Pudding',
    category: 'desserts',
    description: 'Gently steamed egg custard crowned with bitter-sweet amber caramel syrup.',
    price: 18,
    requiredPhase: 6,
    prepStation: 'dessert_chiller',
    servingModel: 'cup_pudding',
    tag: 'Gentle',
    icon: '🍮',
  },
  {
    id: 'fruit_tartlet',
    name: 'Glazed Fresh Fruit Tartlet',
    category: 'desserts',
    description: 'Crisp butter pastry cup filled with vanilla bean pastry cream and fresh kiwi and berries.',
    price: 22,
    requiredPhase: 8,
    prepStation: 'dessert_chiller',
    servingModel: 'plate_cheesecake',
    tag: 'Masterpiece',
    icon: '🥧',
  },

  // ================= SEASONAL SPECIALS (4 items) =================
  {
    id: 'special_autumn_maple',
    name: 'Autumn Maple Cinnamon Cold Brew',
    category: 'specials',
    description: 'Cold brew topped with velvety maple cold foam and freshly grated nutmeg.',
    price: 25,
    requiredPhase: 2,
    prepStation: 'espresso_bar',
    servingModel: 'glass_iced',
    tag: 'Autumn',
    icon: '🍁',
  },
  {
    id: 'special_sakura_frappe',
    name: 'Spring Blossom Sakura Frappe',
    category: 'specials',
    description: 'Blended white peach and cherry blossom milk tea topped with pink petal sugar.',
    price: 25,
    requiredPhase: 3,
    prepStation: 'blender_beverage',
    servingModel: 'special_sakura',
    tag: 'Spring',
    icon: '🌸',
  },
  {
    id: 'special_pumpkin_soup',
    name: 'Spiced Pumpkin Soup with Sourdough',
    category: 'specials',
    description: 'Velvety roasted pumpkin and coconut cream soup served with toasted sourdough crusts.',
    price: 28,
    requiredPhase: 5,
    prepStation: 'kitchen_stove',
    servingModel: 'special_pumpkin',
    tag: 'Cozy Season',
    icon: '🎃',
  },
  {
    id: 'special_peppermint_mocha',
    name: 'Winter Peppermint Mocha Swirl',
    category: 'specials',
    description: 'Dark cocoa espresso infused with refreshing crushed candy peppermint essence.',
    price: 26,
    requiredPhase: 6,
    prepStation: 'espresso_bar',
    servingModel: 'cup_latte',
    tag: 'Winter',
    icon: '❄️',
  },
];

export interface CafeTheme {
  id: string;
  name: string;
  description: string;
  requiredPhase: number;
  wallColor: number;
  floorColor: number;
  woodColor: number;
  cushionColor: number;
  accentColor: string;
}

export const CAFE_THEMES: CafeTheme[] = [
  {
    id: 'wooden',
    name: 'Warm Honey Wood (Classic)',
    description: 'Cozy neighborhood warmth with natural oak beams and golden sunlight.',
    requiredPhase: 1,
    wallColor: 0xfcf6e8,
    floorColor: 0xa87144,
    woodColor: 0x854e2b,
    cushionColor: 0x7fa382,
    accentColor: '#B87D4B',
  },
  {
    id: 'garden',
    name: 'Pastel Garden Sanctuary',
    description: 'Floral sage green accents, terracotta pavers, and botanical freshness.',
    requiredPhase: 3,
    wallColor: 0xf0f7ee,
    floorColor: 0x8fa382,
    woodColor: 0x6e503b,
    cushionColor: 0xcf7c87,
    accentColor: '#5E8C61',
  },
  {
    id: 'modern',
    name: 'Modern Minimalist Studio',
    description: 'Clean Scandinavian lines, soft neutral tones, brass trim, and airy calm.',
    requiredPhase: 4,
    wallColor: 0xf8f9fa,
    floorColor: 0x7a8288,
    woodColor: 0x3d4349,
    cushionColor: 0xdeb447,
    accentColor: '#3D5A80',
  },
  {
    id: 'books',
    name: 'Book & Coffee Lounge',
    description: 'Deep chestnut bookshelves, amber reading lamps, and leather armchairs.',
    requiredPhase: 5,
    wallColor: 0xf4ede2,
    floorColor: 0x5b3820,
    woodColor: 0x3e2415,
    cushionColor: 0x9e3b43,
    accentColor: '#8B4513',
  },
  {
    id: 'country',
    name: 'Rustic Countryside Bakery',
    description: 'Exposed cream brickwork, cedar farmhouse counters, and harvest dried flowers.',
    requiredPhase: 6,
    wallColor: 0xfef9f0,
    floorColor: 0xb58c5c,
    woodColor: 0x6e4726,
    cushionColor: 0xd48828,
    accentColor: '#C46445',
  },
  {
    id: 'evening',
    name: 'Chic Twilight Bistro',
    description: 'Rich twilight indigo walls, glowing brass chandeliers, and velvet upholstery.',
    requiredPhase: 7,
    wallColor: 0x2b3342,
    floorColor: 0x383431,
    woodColor: 0x221e1d,
    cushionColor: 0xa33b5c,
    accentColor: '#5A67D8',
  },
];

/**
 * Returns all menu items unlocked for a given café interior phase
 */
export function getUnlockedMenuItems(interiorPhase: number): MenuItem[] {
  return CAFE_MENU_ITEMS.filter((item) => item.requiredPhase <= interiorPhase);
}

/**
 * Returns a random unlocked menu item suitable for customer orders
 */
export function getRandomUnlockedOrder(interiorPhase: number): MenuItem {
  const unlocked = getUnlockedMenuItems(interiorPhase);
  if (unlocked.length === 0) return CAFE_MENU_ITEMS[0];
  const idx = Math.floor(Math.random() * unlocked.length);
  return unlocked[idx];
}

export interface WallColorOption {
  id: string;
  name: string;
  color: number;
  hex: string;
  trimColor: number;
}

export const WALL_COLOR_OPTIONS: WallColorOption[] = [
  { id: 'theme_default', name: 'Match Theme', color: 0xfcf6e8, hex: '#FCF6E8', trimColor: 0x854e2b },
  { id: 'warm_cream', name: 'Warm Cream', color: 0xfbf4e4, hex: '#FBF4E4', trimColor: 0x8b5a34 },
  { id: 'sage_leaf', name: 'Soft Sage', color: 0xdde9d8, hex: '#DDE9D8', trimColor: 0x6b523d },
  { id: 'honey_butter', name: 'Sunlit Butter', color: 0xf7e6be, hex: '#F7E6BE', trimColor: 0x854e2b },
  { id: 'coastal_mist', name: 'Coastal Mist', color: 0xdbe7ee, hex: '#DBE7EE', trimColor: 0x4f5d6b },
  { id: 'blush_clay', name: 'Terracotta Blush', color: 0xf3dfd6, hex: '#F3DFD6', trimColor: 0x7c4636 },
  { id: 'evening_slate', name: 'Twilight Slate', color: 0x354052, hex: '#354052', trimColor: 0x26201d },
];

export interface FloorMaterialOption {
  id: string;
  name: string;
  color: number;
  seamColor: number;
  hex: string;
  pattern: 'plank' | 'tile' | 'stone';
}

export const FLOOR_MATERIAL_OPTIONS: FloorMaterialOption[] = [
  { id: 'theme_default', name: 'Match Theme', color: 0xa87144, seamColor: 0x4d301c, hex: '#A87144', pattern: 'plank' },
  { id: 'honey_pine', name: 'Honey Pine', color: 0xb88454, seamColor: 0x6f4826, hex: '#B88454', pattern: 'plank' },
  { id: 'dark_walnut', name: 'Dark Walnut', color: 0x5c3c24, seamColor: 0x362113, hex: '#5C3C24', pattern: 'plank' },
  { id: 'cream_terrazzo', name: 'Cream Tile', color: 0xe6dfd1, seamColor: 0xbcb3a3, hex: '#E6DFD1', pattern: 'tile' },
  { id: 'sage_stone', name: 'Sage Pavers', color: 0x8ca083, seamColor: 0x5d6e56, hex: '#8CA083', pattern: 'stone' },
  { id: 'terracotta_tile', name: 'Provincial Clay', color: 0xb86d4c, seamColor: 0x7a422b, hex: '#B86D4C', pattern: 'tile' },
];

export interface LightingAmbianceOption {
  id: string;
  name: string;
  description: string;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  sunColor: number;
  sunIntensity: number;
  pendantEmissive: number;
  pendantIntensity: number;
  swatchHex: string;
}

export const LIGHTING_AMBIANCE_OPTIONS: LightingAmbianceOption[] = [
  {
    id: 'warm_daylight',
    name: 'Warm Daylight',
    description: 'Bright, cheerful morning sun streaming through café windows.',
    hemiSky: 0xf4f8ff,
    hemiGround: 0x8c7a62,
    hemiIntensity: 1.0,
    sunColor: 0xfff8e4,
    sunIntensity: 1.38,
    pendantEmissive: 0xffcb52,
    pendantIntensity: 1.15,
    swatchHex: '#FFF1C9',
  },
  {
    id: 'morning_breeze',
    name: 'Crisp Morning',
    description: 'Fresh clear dawn light with soft cool shadows.',
    hemiSky: 0xe8f5ff,
    hemiGround: 0x7a9280,
    hemiIntensity: 1.08,
    sunColor: 0xffffff,
    sunIntensity: 1.28,
    pendantEmissive: 0xffe4a0,
    pendantIntensity: 0.75,
    swatchHex: '#E3F3FF',
  },
  {
    id: 'golden_hour',
    name: 'Golden Hour',
    description: 'Rich afternoon amber sunlight warming the wood grain.',
    hemiSky: 0xffe5bd,
    hemiGround: 0x7d5d3f,
    hemiIntensity: 0.92,
    sunColor: 0xffc87a,
    sunIntensity: 1.48,
    pendantEmissive: 0xffb84d,
    pendantIntensity: 1.5,
    swatchHex: '#FFCA7A',
  },
  {
    id: 'cozy_evening',
    name: 'Cozy Lantern',
    description: 'Soft twilight ambiance lit by warm glowing pendant lamps.',
    hemiSky: 0xaab9d8,
    hemiGround: 0x4b3f36,
    hemiIntensity: 0.72,
    sunColor: 0xffd59e,
    sunIntensity: 0.85,
    pendantEmissive: 0xffb845,
    pendantIntensity: 2.2,
    swatchHex: '#5A678A',
  },
];

export interface FurnitureVariantOption {
  id: string;
  name: string;
  swatchHex: string;
  woodHex: number;
  accentHex: number;
  fabricHex: number;
}

export const FURNITURE_VARIANTS: FurnitureVariantOption[] = [
  { id: 'default', name: 'Natural Oak', swatchHex: '#A87144', woodHex: 0xa87144, accentHex: 0x854e2b, fabricHex: 0x7fa382 },
  { id: 'walnut', name: 'Deep Walnut', swatchHex: '#5A3A24', woodHex: 0x5a3a24, accentHex: 0x3b2314, fabricHex: 0xcf7c87 },
  { id: 'birch', name: 'Pale Birch', swatchHex: '#E0C8A6', woodHex: 0xe0c8a6, accentHex: 0xb8966e, fabricHex: 0x8ea9b8 },
  { id: 'sage', name: 'Meadow Sage', swatchHex: '#749B78', woodHex: 0x8f6b47, accentHex: 0x5e8261, fabricHex: 0x749b78 },
  { id: 'terracotta', name: 'Warm Clay', swatchHex: '#C46445', woodHex: 0x9b6442, accentHex: 0xb25438, fabricHex: 0xc46445 },
  { id: 'cream', name: 'Soft Cream', swatchHex: '#F3EAD8', woodHex: 0xdccab0, accentHex: 0x9e8870, fabricHex: 0xf3ead8 },
];

