/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PlacedDecoration, ShopItem, EnvironmentType } from '../types/game';
import { SHOP_ITEMS } from '../data/shopCatalog';
import { DecorationCardThumbnail } from './DecorationCardThumbnail';
import {
  Package,
  TreePine,
  Coffee,
  Plus,
  Archive,
  ShoppingBag,
  Info,
  X,
  Maximize2,
  Check,
} from 'lucide-react';
import { DoodleFlower, DoodleStar } from './CuteDoodles';

interface CollectionViewProps {
  inventory: Record<string, number>;
  interiorInventory: Record<string, number>;
  placedDecorations: PlacedDecoration[];
  interiorDecorations: PlacedDecoration[];
  onStartPlacement: (item: ShopItem) => void;
  onStoreItem: (instanceId: string, env: EnvironmentType) => void;
  onNavigate: (tab: any) => void;
}

export function CollectionView({
  inventory,
  interiorInventory,
  placedDecorations,
  interiorDecorations,
  onStartPlacement,
  onStoreItem,
  onNavigate,
}: CollectionViewProps) {
  const [selectedEnv, setSelectedEnv] = useState<EnvironmentType>('exterior');
  const [inspectingItem, setInspectingItem] = useState<ShopItem | null>(null);

  const currentInv = selectedEnv === 'exterior' ? inventory : interiorInventory;
  const currentPlaced = selectedEnv === 'exterior' ? placedDecorations : interiorDecorations;

  // Filter shop items owned in this environment
  const ownedItems = SHOP_ITEMS.filter(
    (item) => item.environment === selectedEnv && (currentInv[item.id] || 0) > 0
  );

  const totalOwnedCount = Object.values(currentInv).reduce((acc, count) => acc + count, 0);

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto p-2 sm:p-4 gap-4 select-none touch-pan-y">
      {/* Header */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#8F817E] font-medium mb-1">
            <Package className="w-3.5 h-3.5 text-[#8C6D4F]" />
            <span>INVENTORY & REPOSITORY</span>
          </div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold font-display text-[#433835]">
              My Collection & Bag
            </h2>
            <DoodleFlower className="w-4 h-4 text-[#F7AEC3]" />
          </div>
          <p className="text-xs text-[#7A6B58] mt-1">
            Distinct inventories for outdoor town decorations and indoor café furniture. Stored items are preserved permanently.
          </p>
        </div>

        <div className="bg-[#FAF4EB] border border-[#EAE0D0] px-4 py-2.5 rounded-2xl text-right">
          <span className="text-[11px] text-[#8F817E] block font-medium">Items in Bag</span>
          <span className="text-sm font-bold font-display text-[#433835]">
            {totalOwnedCount} pieces
          </span>
        </div>
      </div>

      {/* Environment Selector: Exterior vs Interior */}
      <div className="flex items-center gap-2 bg-[#FAF4EB] p-1.5 rounded-2xl border border-[#EAE0D0]">
        <button
          onClick={() => setSelectedEnv('exterior')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[40px] ${
            selectedEnv === 'exterior'
              ? 'bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF]/50'
          }`}
        >
          <TreePine className="w-4 h-4" />
          <span>Town Exterior Bag</span>
        </button>

        <button
          onClick={() => setSelectedEnv('interior')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[40px] ${
            selectedEnv === 'interior'
              ? 'bg-[#FFE4D1] text-[#93481E] border border-[#F8C6A5] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF]/50'
          }`}
        >
          <Coffee className="w-4 h-4" />
          <span>Café Interior Furniture</span>
        </button>
      </div>

      {/* Empty State */}
      {ownedItems.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-dashed border-[#EAE0D0] rounded-3xl p-8 text-center flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF4EB] border border-[#EAE0D0] flex items-center justify-center text-2xl text-[#8F817E]">
            🎒
          </div>
          <h3 className="font-display text-base font-bold text-[#433835]">
            No items in {selectedEnv === 'exterior' ? 'Town Bag' : 'Café Bag'}
          </h3>
          <p className="text-xs text-[#7A6B58] max-w-sm">
            Visit the Decoration Workshop to acquire trees, flowers, and cozy furniture using your Gold.
          </p>
          <button
            onClick={() => onNavigate('build')}
            className="mt-2 px-5 py-2.5 bg-[#FFE4D1] hover:bg-[#F8C6A5] text-[#93481E] border border-[#F8C6A5] text-xs font-bold font-display rounded-2xl shadow-xs flex items-center gap-1.5 transition-all active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Open Workshop</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
          {ownedItems.map((item) => {
            const totalOwned = currentInv[item.id] || 0;
            const placedList = currentPlaced.filter((p) => p.itemId === item.id);
            const placedCount = placedList.length;
            const storedCount = Math.max(0, totalOwned - placedCount);

            return (
              <div
                key={item.id}
                className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-4 flex flex-col justify-between shadow-[0_2px_12px_rgba(101,91,89,0.03)] hover:border-[#D8C7B2] transition-colors group cursor-pointer"
                onClick={() => setInspectingItem(item)}
              >
                <div>
                  {/* Thumbnail & Badges */}
                  <div className="relative mb-3">
                    <DecorationCardThumbnail
                      itemId={item.id}
                      alt={item.name}
                      className="w-full h-32 rounded-2xl"
                    />
                    <span className="absolute top-2 right-2 text-xs font-bold font-display bg-[#FAF4EB] text-[#655B59] border border-[#EAE0D0] px-2.5 py-0.5 rounded-lg">
                      Owned: {totalOwned}
                    </span>
                    <span className="absolute bottom-2 left-2 text-[10px] font-bold font-display uppercase tracking-wider bg-[#FFFDF7]/90 px-2 py-0.5 rounded-md text-[#7A6B58] border border-[#EAE0D0]">
                      {item.width}×{item.height}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <h3 className="font-bold text-sm text-[#433835] font-display">
                        {item.name}
                      </h3>
                      <span className="text-[11px] text-[#8F817E] capitalize">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#7A6B58] leading-relaxed mb-3 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div
                  className="pt-2.5 border-t border-[#F5EFE6] flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="text-[11px] text-[#8F817E]">
                    <span>In Bag: </span>
                    <strong className="text-[#433835] font-display">{storedCount}</strong>
                    <span> · Placed: {placedCount}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {placedCount > 0 && (
                      <button
                        onClick={() => {
                          const toStore = placedList[placedList.length - 1];
                          if (toStore) onStoreItem(toStore.instanceId, selectedEnv);
                        }}
                        className="px-2.5 py-1.5 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] rounded-xl text-xs font-bold font-display flex items-center gap-1 border border-[#EAE0D0] min-h-[34px] transition-all active:scale-95"
                        title="Store one placed item back in bag"
                      >
                        <Archive className="w-3.5 h-3.5" />
                        <span>Store</span>
                      </button>
                    )}

                    {storedCount > 0 && (
                      <button
                        onClick={() => {
                          onStartPlacement(item);
                        }}
                        className="px-3.5 py-1.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-xl text-xs font-bold font-display shadow-xs flex items-center gap-1 min-h-[34px] transition-all active:scale-95"
                        title="Place this decoration in 3D"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Place</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Item Details Inspection Modal */}
      {inspectingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/50"
          onClick={() => setInspectingItem(null)}
        >
          <div
            className="relative w-full max-w-sm bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl shadow-[0_12px_40px_rgba(101,91,89,0.15)] p-5 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold font-display text-[#433835]">
                  {inspectingItem.name}
                </h3>
                <span className="text-xs text-[#8F817E] capitalize">
                  {inspectingItem.category} · {inspectingItem.width}×{inspectingItem.height} Footprint
                </span>
              </div>
              <button
                onClick={() => setInspectingItem(null)}
                className="p-1.5 rounded-full hover:bg-[#FAF4EB] text-[#8F817E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <DecorationCardThumbnail
              itemId={inspectingItem.id}
              alt={inspectingItem.name}
              className="w-full h-44 rounded-2xl shadow-inner"
            />

            <p className="text-xs text-[#7A6B58] leading-relaxed">
              {inspectingItem.description}
            </p>

            {(() => {
              const totalOwned = currentInv[inspectingItem.id] || 0;
              const placedList = currentPlaced.filter((p) => p.itemId === inspectingItem.id);
              const placedCount = placedList.length;
              const storedCount = Math.max(0, totalOwned - placedCount);

              return (
                <div className="space-y-3">
                  <div className="bg-[#FAF4EB] border border-[#EAE0D0] p-3 rounded-2xl flex items-center justify-around text-center text-xs font-display">
                    <div>
                      <span className="text-[#8F817E] text-[11px] block">Total Owned</span>
                      <strong className="text-sm text-[#433835]">{totalOwned}</strong>
                    </div>
                    <div className="w-px h-8 bg-[#EAE0D0]" />
                    <div>
                      <span className="text-[#8F817E] text-[11px] block">Available in Bag</span>
                      <strong className="text-sm text-[#285E3B]">{storedCount}</strong>
                    </div>
                    <div className="w-px h-8 bg-[#EAE0D0]" />
                    <div>
                      <span className="text-[#8F817E] text-[11px] block">Placed in 3D</span>
                      <strong className="text-sm text-[#93481E]">{placedCount}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    {placedCount > 0 && (
                      <button
                        onClick={() => {
                          const toStore = placedList[placedList.length - 1];
                          if (toStore) onStoreItem(toStore.instanceId, selectedEnv);
                        }}
                        className="flex-1 py-2.5 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] rounded-2xl text-xs font-bold font-display border border-[#EAE0D0] flex items-center justify-center gap-1.5 transition-all min-h-[42px]"
                      >
                        <Archive className="w-4 h-4" />
                        <span>Store 1 Back</span>
                      </button>
                    )}

                    {storedCount > 0 ? (
                      <button
                        onClick={() => {
                          const item = inspectingItem;
                          setInspectingItem(null);
                          onStartPlacement(item);
                        }}
                        className="flex-1 py-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-2xl text-xs font-bold font-display shadow-xs flex items-center justify-center gap-1.5 transition-all min-h-[42px]"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Place Now</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setInspectingItem(null);
                          onNavigate('build');
                        }}
                        className="flex-1 py-2.5 bg-[#FFE4D1] hover:bg-[#F8C6A5] text-[#93481E] border border-[#F8C6A5] rounded-2xl text-xs font-bold font-display shadow-xs flex items-center justify-center gap-1.5 transition-all min-h-[42px]"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Buy More in Shop</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
