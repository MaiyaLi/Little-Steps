/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ShopItem, EnvironmentType, PlacedDecoration, BuildMenuCategory } from '../types/game';
import { SHOP_ITEMS, getItemBuildCategory } from '../data/shopCatalog';
import { FURNITURE_VARIANTS } from '../data/cafeMenuData';
import { CoinIcon } from './PixelSprites';
import { DecorationCardThumbnail } from './DecorationCardThumbnail';
import { Decoration3DViewer } from './Decoration3DViewer';
import { GraphicsQualityPreset } from '../utils/graphicsQuality';
import {
  Hammer,
  ShoppingBag,
  RotateCw,
  Move,
  Sparkles,
  TreePine,
  Coffee,
  X,
  Package,
  Heart,
  Lock,
  ArrowLeft,
  Sun,
  Home,
  LayoutGrid,
} from 'lucide-react';
import { DoodleFlower, DoodleStar } from './CuteDoodles';

interface BuildViewProps {
  gold: number;
  currentLocation: 'town' | 'cafe_interior';
  inventory: Record<string, number>;
  interiorInventory: Record<string, number>;
  placedDecorations: PlacedDecoration[];
  interiorDecorations: PlacedDecoration[];
  activePlacementItem: ShopItem | null;
  activePlacementRotation: number;
  activePlacementVariant?: string;
  onChangePlacementVariant?: (variant: string) => void;
  selectedPlacedItem: PlacedDecoration | null;
  cafeUnlocked?: boolean;
  petUnlocked?: boolean;
  exteriorPhase?: number;
  daysPlayedCount?: number;
  onBuyItem: (item: ShopItem) => void;
  onStartPlacement: (item: ShopItem, variant?: string) => void;
  onRotatePlacement: () => void;
  onCancelPlacement: () => void;
  onMovePlacedItem: (instanceId: string) => void;
  onStorePlacedItem: (instanceId: string) => void;
  onToggleLocation: () => void;
  onClose?: () => void;
  graphicsQuality?: GraphicsQualityPreset;
}

type MainViewMode = 'shop' | 'inventory';

export type ExtendedBuildCategory =
  | 'all'
  | 'buildings'
  | 'outdoor_furniture'
  | 'garden_decorations'
  | 'cafe_furniture'
  | 'pet_furniture'
  | 'lighting'
  | 'plants_trees'
  | 'inventory';

interface CategoryOption {
  id: ExtendedBuildCategory;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  description: string;
  isUnlocked: boolean;
  lockReason?: string;
  activeColor: string;
}

export function BuildView({
  gold,
  currentLocation,
  inventory,
  interiorInventory,
  placedDecorations,
  interiorDecorations,
  activePlacementItem,
  activePlacementRotation,
  activePlacementVariant = 'default',
  onChangePlacementVariant,
  selectedPlacedItem,
  cafeUnlocked = true,
  petUnlocked = false,
  exteriorPhase = 1,
  daysPlayedCount = 1,
  onBuyItem,
  onStartPlacement,
  onRotatePlacement,
  onCancelPlacement,
  onMovePlacedItem,
  onStorePlacedItem,
  onToggleLocation,
  onClose,
  graphicsQuality,
}: BuildViewProps) {
  // Main tab: Shop vs My Items
  const [mainMode, setMainMode] = useState<MainViewMode>('shop');

  // Shop category tab
  const [activeCategory, setActiveCategory] = useState<ExtendedBuildCategory>('all');

  // Selected item & variant finish for the large preview modal
  const [inspectItem, setInspectItem] = useState<ShopItem | null>(null);
  const [inspectVariant, setInspectVariant] = useState<string>('default');

  // Dedicated Purchase Confirmation Modal
  const [purchaseModalItem, setPurchaseModalItem] = useState<ShopItem | null>(null);

  // Quick purchase loading & rapid-tap guard
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const buyLockRef = React.useRef(false);

  // Unlock conditions
  const isCafeBuilt = cafeUnlocked || exteriorPhase >= 2;
  const isPetSystemReady = petUnlocked;

  // Categories definition matching explicit request
  const categoryOptions: CategoryOption[] = [
    {
      id: 'all',
      label: 'All Items',
      shortLabel: 'All Items',
      icon: <LayoutGrid className="w-4 h-4 text-[#433835]" />,
      description: 'Explore the full catalog of handcrafted 3D items for your town.',
      isUnlocked: true,
      activeColor: 'bg-[#FFF0BD] text-[#7E570C] border-[#F5DE88]',
    },
    {
      id: 'buildings',
      label: 'Buildings',
      shortLabel: 'Buildings',
      icon: <Home className="w-4 h-4 text-[#8C5A38]" />,
      description: 'Café construction stages, foundation timbers, roofings, and structures.',
      isUnlocked: true,
      activeColor: 'bg-[#FFE4D1] text-[#93481E] border-[#F8C6A5]',
    },
    {
      id: 'outdoor_furniture',
      label: 'Outdoor Furniture',
      shortLabel: 'Outdoor Furn',
      icon: <Coffee className="w-4 h-4 text-[#A05328]" />,
      description: 'Cedar benches, parasol tables, wooden seating, and rustic loungers.',
      isUnlocked: true,
      activeColor: 'bg-[#FAF4EB] text-[#655B59] border-[#EAE0D0]',
    },
    {
      id: 'garden_decorations',
      label: 'Garden Decorations',
      shortLabel: 'Garden Decor',
      icon: <Sparkles className="w-4 h-4 text-[#387550]" />,
      description: 'Garden ponds, wooden fences, cobblestone pathway tiles, and signage.',
      isUnlocked: true,
      activeColor: 'bg-[#DDF0E3] text-[#285E3B] border-[#BEDDC7]',
    },
    {
      id: 'cafe_furniture',
      label: 'Café / Home Furniture',
      shortLabel: 'Café / Home',
      icon: <Coffee className="w-4 h-4 text-[#9C4A65]" />,
      description: 'Service counters, oak tables, armchairs, bookshelves, and bakery warmers.',
      isUnlocked: isCafeBuilt,
      lockReason: 'Construct Café Phase 2 to unlock café interior furniture',
      activeColor: 'bg-[#F7DDE5] text-[#8F3E57] border-[#F2C1CE]',
    },
    {
      id: 'pet_furniture',
      label: 'Pet Furniture',
      shortLabel: 'Pet Furn',
      icon: <Heart className="w-4 h-4 text-[#6B4E9E]" />,
      description: 'Wicker beds, agility tunnels, cat trees, water fountains, and food bowls.',
      isUnlocked: isPetSystemReady,
      lockReason: 'Complete 3 daily tasks to unlock pet companion & pet decor',
      activeColor: 'bg-[#E8E0F7] text-[#5A3C8B] border-[#D4C3EF]',
    },
    {
      id: 'lighting',
      label: 'Lighting',
      shortLabel: 'Lighting',
      icon: <Sun className="w-4 h-4 text-[#C48C28]" />,
      description: 'Wrought-iron street lamps, garden lanterns, and warm brass fixtures.',
      isUnlocked: true,
      activeColor: 'bg-[#FFF8E6] text-[#8C5D1E] border-[#F8E1A6]',
    },
    {
      id: 'plants_trees',
      label: 'Plants & Trees',
      shortLabel: 'Plants & Trees',
      icon: <TreePine className="w-4 h-4 text-[#2D6643]" />,
      description: 'Lush apple trees, flowering shrubs, flower beds, and terracotta planters.',
      isUnlocked: true,
      activeColor: 'bg-[#E5F5EA] text-[#285E3B] border-[#BEDDC7]',
    },
    {
      id: 'inventory',
      label: 'My Bag',
      shortLabel: 'My Bag',
      icon: <Package className="w-4 h-4 text-[#345F8B]" />,
      description: 'Stored items you own ready to place or move in your 3D town.',
      isUnlocked: true,
      activeColor: 'bg-[#DDECF9] text-[#345F8B] border-[#B7D3EE]',
    },
  ];

  // Current category metadata
  const currentCategoryMeta = categoryOptions.find((c) => c.id === activeCategory) || categoryOptions[0];

  // Helper to get total owned count across exterior and interior
  const getOwnedCount = (item: ShopItem) => {
    return item.environment === 'interior'
      ? interiorInventory[item.id] || 0
      : inventory[item.id] || 0;
  };

  // Helper to get placed count
  const getPlacedCount = (item: ShopItem) => {
    const list = item.environment === 'interior' ? interiorDecorations : placedDecorations;
    return list.filter((p) => p.itemId === item.id).length;
  };

  // Filter items by active category
  const categoryItems = useMemo(() => {
    return SHOP_ITEMS.filter((item) => {
      if (activeCategory === 'all') return true;
      if (activeCategory === 'buildings') {
        return (
          (item.environment === 'exterior' &&
            ((item.category as string) === 'structure' ||
              (item.category as string) === 'equipment' ||
              item.id.includes('fence'))) ||
          item.buildCategory === 'cafe_exterior'
        );
      }
      if (activeCategory === 'outdoor_furniture') {
        return (item.category === 'furniture' || item.category === 'seating') && item.environment === 'exterior';
      }
      if (activeCategory === 'garden_decorations') {
        return (
          item.category === 'path' ||
          (item.category === 'decor' && item.environment === 'exterior') ||
          item.id.includes('fence') ||
          item.id.includes('arch') ||
          item.id.includes('sign') ||
          item.id.includes('rock') ||
          item.id.includes('pond')
        );
      }
      if (activeCategory === 'cafe_furniture') {
        return item.environment === 'interior' || item.buildCategory === 'cafe_interior' || item.id.startsWith('cafe_');
      }
      if (activeCategory === 'pet_furniture') {
        return item.category === 'pet' || item.buildCategory === 'pet_home' || item.id.startsWith('pet_');
      }
      if (activeCategory === 'lighting') {
        return item.category === 'lighting' || item.id.includes('lamp') || item.id.includes('lantern');
      }
      if (activeCategory === 'plants_trees') {
        return item.category === 'plant' || item.id.includes('tree') || item.id.includes('flower') || item.id.includes('shrub');
      }
      return true;
    });
  }, [activeCategory]);

  // Owned inventory items
  const ownedItemsList = useMemo(() => {
    return SHOP_ITEMS.filter((item) => getOwnedCount(item) > 0);
  }, [inventory, interiorInventory]);

  // Handle direct Buy immediately with rapid-tap protection (no artificial delay)
  const handleBuy = (item: ShopItem) => {
    if (gold < item.cost || buyLockRef.current) return;
    buyLockRef.current = true;
    setBuyingId(item.id);
    onBuyItem(item);
    setBuyingId(null);
    queueMicrotask(() => {
      buyLockRef.current = false;
    });
  };

  // Handle Confirmed Purchase with optional immediate placement
  const handleConfirmPurchase = (item: ShopItem, autoPlace = false, variant: string = 'default') => {
    if (gold < item.cost || buyLockRef.current) return;
    buyLockRef.current = true;
    setBuyingId(item.id);
    onBuyItem(item);
    setBuyingId(null);
    setPurchaseModalItem(null);
    setInspectItem(null);
    if (autoPlace) {
      handlePlace(item, variant);
    }
    queueMicrotask(() => {
      buyLockRef.current = false;
    });
  };

  // Handle Start Placement
  const handlePlace = (item: ShopItem, variant: string = 'default') => {
    const isInteriorItem = item.environment === 'interior';
    const isCurrentInterior = currentLocation === 'cafe_interior';
    if (isInteriorItem !== isCurrentInterior) {
      onToggleLocation();
    }
    onStartPlacement(item, variant);
  };

  const openInspector = (item: ShopItem) => {
    setInspectItem(item);
    setInspectVariant('default');
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden select-none bg-[#FFFDF7]">
      {/* Pinned Top Controls & Filters (Header, Mode Switcher, Categories) */}
      <div className="shrink-0 p-2.5 sm:p-3.5 pb-2 space-y-2 sm:space-y-2.5 border-b border-[#EFE4D6] bg-[#FFFDF7]">
        {/* Mobile Grab Handle Indicator */}
        <div className="w-8 h-1 bg-[#EAE0D0] rounded-full mx-auto md:hidden" />

        {/* 1. CLEAN TOP HEADER */}
        <div className="flex items-center justify-between gap-2">
          {/* Left: Icon & Title */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FFE4D1] border border-[#F8C6A5] flex items-center justify-center shrink-0 shadow-xs">
              <Hammer className="w-4 h-4 text-[#93481E]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="font-display text-sm sm:text-base font-bold text-[#433835] truncate">
                  Workshop
                </h1>
                <DoodleFlower className="w-3.5 h-3.5 text-[#F7AEC3] hidden sm:inline" />
              </div>
              <p className="text-[11px] text-[#8F817E] truncate hidden sm:block">
                Decorations for your peaceful town & café
              </p>
            </div>
          </div>

          {/* Right: Gold Wallet & Close Button */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="flex items-center gap-1 bg-[#FFF0BD]/80 border border-[#F5DE88] px-2.5 py-1 rounded-xl text-xs font-bold font-display text-[#7E570C] tabular-nums">
              <CoinIcon className="w-3.5 h-3.5" />
              <span>{gold}</span>
            </div>

            {onClose && (
              <button
                onClick={onClose}
                className="px-2.5 py-1 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#655B59] font-display text-xs font-bold flex items-center gap-1 transition-all active:scale-95 min-h-[34px]"
                title="Return to 3D Town"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Close</span>
                <X className="w-3.5 h-3.5 hidden sm:inline" />
              </button>
            )}
          </div>
        </div>

        {/* 2. MAIN MODE TOGGLE: SHOP vs MY ITEMS */}
        <div className="flex items-center bg-[#FAF4EB] p-1 rounded-xl border border-[#EAE0D0]">
          <button
            onClick={() => {
              setMainMode('shop');
              if (activeCategory === 'inventory') {
                setActiveCategory('all');
              }
            }}
            className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[34px] ${
              mainMode === 'shop'
                ? 'bg-[#FFFFFF] text-[#433835] shadow-xs border border-[#EAE0D0]'
                : 'text-[#8F817E] hover:text-[#433835]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Shop</span>
          </button>

          <button
            onClick={() => {
              setMainMode('inventory');
              setActiveCategory('inventory');
            }}
            className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[34px] ${
              mainMode === 'inventory'
                ? 'bg-[#FFFFFF] text-[#433835] shadow-xs border border-[#EAE0D0]'
                : 'text-[#8F817E] hover:text-[#433835]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>My Items</span>
            {ownedItemsList.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#DDF0E3] text-[#285E3B] text-[10px] font-bold">
                {ownedItemsList.reduce((acc, item) => acc + getOwnedCount(item), 0)}
              </span>
            )}
          </button>
        </div>

        {/* 3. ACTIVE PLACEMENT INDICATOR */}
        {activePlacementItem && (
          <div className="bg-[#EDF7F0] border border-[#BEDDC7] rounded-2xl p-2.5 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-[#285E3B] font-medium min-w-0">
              <Move className="w-4 h-4 text-[#3D7D54] shrink-0" />
              <span className="truncate">
                Placing: <strong>{activePlacementItem.name}</strong> ({activePlacementRotation}°)
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={onRotatePlacement}
                className="px-3 py-1.5 bg-[#DDECF9] hover:bg-[#CFE3F5] text-[#345F8B] border border-[#B7D3EE] rounded-xl text-xs font-bold font-display flex items-center gap-1 transition-all active:scale-95"
              >
                <RotateCw className="w-3 h-3" />
                <span>Rotate</span>
              </button>
              <button
                onClick={onCancelPlacement}
                className="px-3 py-1.5 bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] border border-[#EFC0CD] rounded-xl text-xs font-bold font-display flex items-center gap-1 transition-all active:scale-95"
              >
                <X className="w-3 h-3" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Compact Horizontal Category Tabs (Scrollable & responsive) */}
        <div className="flex sm:grid sm:grid-cols-4 gap-2 pt-0.5 overflow-x-auto pb-0.5 no-scrollbar">
          {categoryOptions.map((cat) => {
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (cat.id === 'inventory') {
                    setMainMode('inventory');
                    setActiveCategory('inventory');
                  } else {
                    setMainMode('shop');
                    setActiveCategory(cat.id);
                  }
                }}
                className={`px-3 py-2 shrink-0 sm:shrink rounded-2xl border font-display text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-center min-h-[40px] ${
                  isSelected
                    ? `${cat.activeColor} border shadow-xs scale-[1.01]`
                    : 'bg-[#FAF4EB] border-[#EAE0D0] text-[#7A6B58] hover:bg-[#F2ECE0]'
                }`}
              >
                <span className="shrink-0">{cat.icon}</span>
                <span className="whitespace-nowrap sm:truncate">{cat.shortLabel}</span>
                {!cat.isUnlocked && (
                  <Lock className="w-3 h-3 text-[#A89885] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Independently Scrollable Grid Viewport with Zero-Trap Touch & Wheel Scrolling */}
      <div className="flex-1 min-h-0 overflow-y-auto touch-pan-y overscroll-y-contain p-3 sm:p-4 md:p-5 space-y-4 pb-32 md:pb-16">
        {/* 4. SHOP MODE CONTENT */}
        {mainMode === 'shop' && (
          <div className="space-y-3.5">
            {/* Category Description / Locked Banner */}
            {!currentCategoryMeta.isUnlocked ? (
              <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-3xl p-6 text-center space-y-2 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] border border-[#EAE0D0] flex items-center justify-center mx-auto text-[#7A6B58]">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-[#433835]">
                  {currentCategoryMeta.label} is Locked
                </h3>
                <p className="text-xs text-[#7A6B58] max-w-md mx-auto">
                  {currentCategoryMeta.lockReason}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Category Info Ribbon */}
                <div className="flex items-center justify-between text-xs text-[#8F817E] px-1">
                  <span>{currentCategoryMeta.description}</span>
                  <span className="font-display text-[11px] shrink-0 bg-[#FAF4EB] border border-[#EAE0D0] px-2.5 py-0.5 rounded-xl font-medium text-[#655B59]">
                    {categoryItems.length} Items
                  </span>
                </div>

                {/* 3D Item Card Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
                {categoryItems.map((item) => {
                  const owned = getOwnedCount(item);
                  const placed = getPlacedCount(item);
                  const inStorage = Math.max(0, owned - placed);
                  const isDayLocked =
                    typeof item.requiredDaysPlayed === 'number' &&
                    item.requiredDaysPlayed > (daysPlayedCount || 1);

                  return (
                    <div
                      key={item.id}
                      onClick={() => openInspector(item)}
                      className="group bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3 flex flex-col justify-between shadow-[0_3px_12px_rgba(101,91,89,0.03)] hover:shadow-[0_6px_18px_rgba(101,91,89,0.07)] hover:-translate-y-0.5 transition-all cursor-pointer relative overflow-hidden"
                    >
                      {/* Top Row: Ownership Tag & Price / Day Lock Badge */}
                      <div className="flex items-center justify-between gap-1 mb-1.5 z-10">
                        {isDayLocked ? (
                          <span className="font-display text-[10px] bg-[#FAF0DC] border border-[#DEB447] text-[#8C5D1E] px-2 py-0.5 rounded-lg flex items-center gap-1 font-bold">
                            <Lock className="w-2.5 h-2.5" />
                            Day {item.requiredDaysPlayed}
                          </span>
                        ) : owned > 0 ? (
                          <span className="font-display text-[10px] font-bold bg-[#DDF0E3] border border-[#BEDDC7] text-[#285E3B] px-2 py-0.5 rounded-lg">
                            Owned ({owned})
                          </span>
                        ) : (
                          <span className="font-display text-[10px] text-[#8F817E] bg-[#FAF4EB] border border-[#EAE0D0] px-2 py-0.5 rounded-lg">
                            New
                          </span>
                        )}

                        <div className="flex items-center gap-1 bg-[#FFF0BD]/80 border border-[#F5DE88] px-2 py-0.5 rounded-lg text-[11px] font-bold font-display text-[#7E570C] shrink-0">
                          <span>{item.cost}</span>
                          <CoinIcon className="w-3 h-3" />
                        </div>
                      </div>

                      {/* 3D Rendered Preview Image */}
                      <div className="w-full aspect-square my-1 relative">
                        <DecorationCardThumbnail itemId={item.id} alt={item.name} className="w-full h-full" />
                        {isDayLocked && (
                          <div className="absolute inset-0 bg-[#FAF4EB]/60 flex items-center justify-center rounded-2xl pointer-events-none">
                            <div className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#DEB447] flex items-center justify-center shadow-xs">
                              <Lock className="w-4 h-4 text-[#8C5D1E]" />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Item Info */}
                      <div className="mt-1 space-y-0.5">
                        <h3 className="font-bold text-xs sm:text-sm text-[#433835] font-display leading-tight truncate">
                          {item.name}
                        </h3>

                        {owned > 0 && !isDayLocked && (
                          <div className="text-[10px] text-[#8F817E] flex items-center justify-between">
                            <span>In Bag: <strong className="text-[#655B59]">{inStorage}</strong></span>
                            <span>Placed: <strong className="text-[#655B59]">{placed}</strong></span>
                          </div>
                        )}
                        {isDayLocked && (
                          <p className="text-[10px] text-[#8C5D1E] truncate font-medium">
                            Plays on Day {item.requiredDaysPlayed}
                          </p>
                        )}
                      </div>

                      {/* Bottom Button Action */}
                      <div className="mt-2.5 pt-2 border-t border-[#F5EFE6] flex items-center gap-1.5">
                        {isDayLocked ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openInspector(item);
                            }}
                            className="w-full py-1.5 px-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] border border-[#EAE0D0] rounded-xl text-[11px] font-bold font-display transition-colors flex items-center justify-center gap-1 min-h-[34px]"
                          >
                            <Lock className="w-3 h-3 text-[#A89885]" />
                            <span>Unlocks Day {item.requiredDaysPlayed}</span>
                          </button>
                        ) : inStorage > 0 ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePlace(item);
                            }}
                            className="w-full py-1.5 px-2 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-xl text-xs font-bold font-display shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1 min-h-[34px]"
                            title="Place directly in 3D town"
                          >
                            <Move className="w-3 h-3" />
                            <span>Place</span>
                          </button>
                        ) : (
                          <div className="w-full flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPurchaseModalItem(item);
                              }}
                              className="flex-1 py-1.5 px-2 bg-[#FFF0BD] hover:bg-[#FBE188] text-[#7E570C] border border-[#F5DE88] rounded-xl text-xs font-bold font-display shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1 min-h-[34px]"
                              title="Buy item"
                            >
                              <CoinIcon className="w-3 h-3" />
                              <span>Buy</span>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openInspector(item);
                              }}
                              className="py-1.5 px-2.5 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] border border-[#EAE0D0] rounded-xl text-xs font-bold font-display transition-colors flex items-center justify-center min-h-[34px]"
                              title="Inspect 3D Preview"
                            >
                              <span>3D</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. MY ITEMS INVENTORY MODE */}
      {mainMode === 'inventory' && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between text-xs text-[#8F817E] px-1">
            <span>Decorations you currently own. Place or reposition them anytime!</span>
            <span className="font-display text-[11px] bg-[#FAF4EB] border border-[#EAE0D0] px-2.5 py-0.5 rounded-xl font-medium text-[#655B59]">
              {ownedItemsList.length} Types
            </span>
          </div>

          {ownedItemsList.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-8 text-center space-y-3 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF4EB] border border-[#EAE0D0] flex items-center justify-center mx-auto text-2xl">
                🎒
              </div>
              <h3 className="font-display text-base font-bold text-[#433835]">
                Your Bag is Empty
              </h3>
              <p className="text-xs text-[#7A6B58] max-w-sm mx-auto">
                Visit the Shop Catalog to acquire trees, flowers, benches, and cozy decorations with your Gold!
              </p>
              <button
                onClick={() => setMainMode('shop')}
                className="px-4 py-2 bg-[#FFE4D1] hover:bg-[#F8C6A5] text-[#93481E] border border-[#F8C6A5] font-display font-bold text-xs rounded-2xl shadow-xs inline-flex items-center gap-1.5 transition-all active:scale-95"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Browse Shop</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
              {ownedItemsList.map((item) => {
                const totalOwned = getOwnedCount(item);
                const placed = getPlacedCount(item);
                const inStorage = Math.max(0, totalOwned - placed);

                return (
                  <div
                    key={item.id}
                    onClick={() => openInspector(item)}
                    className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3 flex flex-col justify-between shadow-[0_3px_12px_rgba(101,91,89,0.03)] hover:shadow-[0_6px_18px_rgba(101,91,89,0.07)] transition-all cursor-pointer"
                  >
                    <div>
                      {/* Top Bag Tag */}
                      <div className="flex items-center justify-between text-[11px] text-[#8F817E] mb-1">
                        <span className="font-display text-[10px] font-bold bg-[#FAF4EB] border border-[#EAE0D0] text-[#655B59] px-2 py-0.5 rounded-lg">
                          Total: {totalOwned}
                        </span>
                        <span className="text-[10px] text-[#285E3B] font-bold">
                          {inStorage > 0 ? `${inStorage} Ready` : 'All Placed'}
                        </span>
                      </div>

                      {/* 3D Preview */}
                      <div className="w-full aspect-square my-1">
                        <DecorationCardThumbnail itemId={item.id} alt={item.name} className="w-full h-full" />
                      </div>

                      <h3 className="font-bold text-xs sm:text-sm text-[#433835] font-display leading-tight truncate mt-1">
                        {item.name}
                      </h3>

                      <p className="text-[10px] text-[#8F817E] line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    </div>

                    {/* Action Bar */}
                    <div className="mt-2.5 pt-2 border-t border-[#F5EFE6]">
                      {inStorage > 0 ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlace(item);
                          }}
                          className="w-full py-1.5 px-2 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-xl text-xs font-bold font-display shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-1 min-h-[34px]"
                        >
                          <Move className="w-3 h-3" />
                          <span>Place ({inStorage} in Bag)</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openInspector(item);
                          }}
                          className="w-full py-1.5 px-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] border border-[#EAE0D0] rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1 min-h-[34px]"
                        >
                          <span>Buy Another ({item.cost}G)</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      </div>

      {/* 6. LARGER 3D INSPECTION & PURCHASE MODAL */}
      {inspectItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setInspectItem(null)}
        >
          <div
            className="bg-[#FFFFFF] border-t sm:border border-[#EFE4D6] rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[85vh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-3 relative animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-2 border-b border-[#F5EFE6] pb-3">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#8F817E] font-medium mb-0.5 capitalize">
                  <span>{getItemBuildCategory(inspectItem).replace('_', ' ')}</span>
                  <span>•</span>
                  <span>Size {inspectItem.width}×{inspectItem.height}</span>
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#433835]">
                  {inspectItem.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setInspectItem(null)}
                className="w-8 h-8 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] border border-[#EAE0D0] flex items-center justify-center transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Large Interactive 3D Viewer */}
            <div className="w-full h-48 sm:h-56 rounded-2xl overflow-hidden border border-[#F5EFE6]">
              <Decoration3DViewer itemId={inspectItem.id} variant={inspectVariant} graphicsQuality={graphicsQuality} className="w-full h-full" />
            </div>

            {/* Color / Wood Finish Selector */}
            <div className="bg-[#FAF4EB]/80 border border-[#EAE0D0] rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-[11px] font-display font-bold text-[#655B59]">
                Finish: {FURNITURE_VARIANTS.find((v) => v.id === inspectVariant)?.name || 'Warm Natural'}
              </span>
              <div className="flex items-center gap-1.5">
                {FURNITURE_VARIANTS.map((v) => {
                  const isActive = inspectVariant === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setInspectVariant(v.id)}
                      title={v.name}
                      className={`w-5 h-5 rounded-full border transition-transform ${
                        isActive ? 'scale-115 ring-2 ring-[#4A3B2C] ring-offset-1' : 'border-[#BDB0A2] hover:scale-105'
                      }`}
                      style={{ backgroundColor: v.swatchHex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Item Description & Ownership */}
            <div className="space-y-2.5">
              <p className="text-xs text-[#7A6B58] leading-relaxed">
                {inspectItem.description}
              </p>

              {/* Distinct Calendar Day Lock Banner */}
              {(() => {
                const isInspectDayLocked =
                  typeof inspectItem.requiredDaysPlayed === 'number' &&
                  inspectItem.requiredDaysPlayed > (daysPlayedCount || 1);

                if (isInspectDayLocked) {
                  const daysRemaining = inspectItem.requiredDaysPlayed! - (daysPlayedCount || 1);
                  return (
                    <div className="bg-[#FAF0DC] border border-[#DEB447] rounded-2xl p-3 text-center space-y-1 shadow-xs">
                      <div className="flex items-center justify-center gap-1.5 font-display text-xs sm:text-sm font-bold text-[#7E570C]">
                        <Lock className="w-4 h-4 text-[#B8860B]" />
                        <span>Unlocks on Distinct Calendar Day {inspectItem.requiredDaysPlayed}</span>
                      </div>
                      <p className="text-[11px] text-[#8C5D1E] leading-relaxed">
                        Played on <strong>{daysPlayedCount || 1} distinct day(s)</strong>.
                        Visit on <strong>{daysRemaining} more day{daysRemaining > 1 ? 's' : ''}</strong> to unlock this item!
                      </p>
                    </div>
                  );
                }
                return null;
              })()}

              {/* Ownership Status Pill */}
              <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-3 flex items-center justify-between text-xs text-[#655B59]">
                <span className="flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#8C7A65]" />
                  <span>
                    Owned: <strong className="text-[#433835]">{getOwnedCount(inspectItem)}</strong>
                  </span>
                </span>
                <span>
                  Placed: <strong className="text-[#433835]">{getPlacedCount(inspectItem)}</strong> · In Bag:{' '}
                  <strong className="text-[#433835]">{Math.max(0, getOwnedCount(inspectItem) - getPlacedCount(inspectItem))}</strong>
                </span>
              </div>
            </div>

            {/* Modal Action Controls */}
            <div className="space-y-2.5 pt-2">
              {/* Buy Button */}
              {(() => {
                const isInspectDayLocked =
                  typeof inspectItem.requiredDaysPlayed === 'number' &&
                  inspectItem.requiredDaysPlayed > (daysPlayedCount || 1);
                const canAfford = gold >= inspectItem.cost;
                const needed = inspectItem.cost - gold;
                const isBuying = buyingId === inspectItem.id;

                if (isInspectDayLocked) {
                  return (
                    <button
                      type="button"
                      disabled
                      className="w-full py-2.5 px-4 rounded-2xl font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-2 bg-[#FAF4EB] text-[#8F817E] border border-[#EAE0D0] cursor-not-allowed opacity-90"
                    >
                      <Lock className="w-4 h-4 text-[#A89885]" />
                      <span>Locked until Day {inspectItem.requiredDaysPlayed}</span>
                    </button>
                  );
                }

                return (
                  <button
                    type="button"
                    onClick={() => setPurchaseModalItem(inspectItem)}
                    disabled={!canAfford || isBuying}
                    className={`w-full py-2.5 px-4 rounded-2xl font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                      canAfford
                        ? 'bg-[#FFF0BD] hover:bg-[#FBE188] text-[#7E570C] border border-[#F5DE88] shadow-xs cursor-pointer'
                        : 'bg-[#FAF4EB] text-[#8F817E] border border-[#EAE0D0] cursor-not-allowed'
                    }`}
                  >
                    {isBuying ? (
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 animate-spin" />
                        Acquiring...
                      </span>
                    ) : canAfford ? (
                      <>
                        <CoinIcon className="w-4 h-4" />
                        <span>Buy for {inspectItem.cost} Gold</span>
                      </>
                    ) : (
                      <span>Need {needed} more Gold to purchase</span>
                    )}
                  </button>
                );
              })()}

              {/* Direct Place Button (if in storage) */}
              {getOwnedCount(inspectItem) - getPlacedCount(inspectItem) > 0 && (
                <button
                  type="button"
                  onClick={() => handlePlace(inspectItem, inspectVariant)}
                  className="w-full py-2.5 px-4 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-2xl font-display text-xs sm:text-sm font-bold shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Move className="w-4 h-4" />
                  <span>Place in World</span>
                </button>
              )}

              {/* Friendly Tip / Close */}
              <div className="flex items-center justify-between pt-1 text-[11px] text-[#8F817E]">
                <span>Decorations are permanent and never decay.</span>
                <button
                  type="button"
                  onClick={() => setInspectItem(null)}
                  className="underline hover:text-[#433835]"
                >
                  Back to Shop
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. DEDICATED PURCHASE CONFIRMATION MODAL */}
      {purchaseModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-60 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setPurchaseModalItem(null)}
        >
          <div
            className="bg-[#FFFFFF] border-t sm:border border-[#EFE4D6] rounded-t-3xl sm:rounded-3xl w-full max-w-sm p-4 sm:p-6 shadow-2xl space-y-3.5 relative animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F5EFE6] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#FFF0BD] border border-[#F5DE88] flex items-center justify-center">
                  <CoinIcon className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base font-bold text-[#433835]">
                  Purchase Confirmation
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPurchaseModalItem(null)}
                className="w-7 h-7 rounded-lg bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Item Card Overview */}
            <div className="flex items-center gap-3 bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-3">
              <div className="w-14 h-14 rounded-xl bg-white border border-[#EAE0D0] shrink-0 overflow-hidden p-1">
                <DecorationCardThumbnail itemId={purchaseModalItem.id} variant={inspectVariant} alt={purchaseModalItem.name} className="w-full h-full" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-sm font-bold text-[#433835] truncate">
                  {purchaseModalItem.name}
                </div>
                <div className="text-[11px] text-[#7A6B58] truncate">
                  {getItemBuildCategory(purchaseModalItem).replace('_', ' ')} • Size {purchaseModalItem.width}×{purchaseModalItem.height}
                </div>
                <div className="flex items-center gap-1 font-display text-xs font-bold text-[#7E570C] mt-0.5">
                  <CoinIcon className="w-3 h-3" />
                  <span>Cost: {purchaseModalItem.cost} Gold</span>
                </div>
              </div>
            </div>

            {/* Wallet Calculation Breakdown */}
            <div className="bg-[#FFFFFF] border border-[#EAE0D0] rounded-2xl p-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#7A6B58]">
                <span>Your Current Gold:</span>
                <span className="font-bold text-[#433835]">{gold} Gold</span>
              </div>
              <div className="flex items-center justify-between text-[#8F3E57]">
                <span>Item Cost:</span>
                <span className="font-bold">-{purchaseModalItem.cost} Gold</span>
              </div>
              <div className="border-t border-[#F5EFE6] pt-1.5 flex items-center justify-between font-bold">
                <span className="text-[#433835]">Balance After:</span>
                <span
                  className={
                    gold >= purchaseModalItem.cost ? 'text-[#285E3B]' : 'text-[#8F3E57]'
                  }
                >
                  {gold - purchaseModalItem.cost} Gold
                </span>
              </div>
            </div>

            {/* Actions */}
            {gold >= purchaseModalItem.cost ? (
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleConfirmPurchase(purchaseModalItem, true, inspectVariant)}
                  className="w-full py-2.5 px-4 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-2xl font-display text-xs sm:text-sm font-bold shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Move className="w-4 h-4" />
                  <span>Confirm Purchase & Place in Town</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmPurchase(purchaseModalItem, false, inspectVariant)}
                  className="w-full py-2.5 px-4 bg-[#FFF0BD] hover:bg-[#FBE188] text-[#7E570C] border border-[#F5DE88] rounded-2xl font-display text-xs sm:text-sm font-bold shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Package className="w-4 h-4" />
                  <span>Confirm Purchase to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPurchaseModalItem(null)}
                  className="w-full py-2 px-4 text-xs text-[#7A6B58] hover:text-[#433835] font-display font-medium text-center"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="space-y-3 pt-1">
                <div className="bg-[#FAF0DC] border border-[#DEB447] rounded-2xl p-3 text-center text-xs text-[#7E570C]">
                  You need <strong>{purchaseModalItem.cost - gold} more Gold</strong> to purchase this decoration. Complete today's steps or town visitor requests to earn Gold!
                </div>
                <button
                  type="button"
                  onClick={() => setPurchaseModalItem(null)}
                  className="w-full py-2 px-4 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] border border-[#EAE0D0] rounded-2xl font-display text-xs font-bold"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
