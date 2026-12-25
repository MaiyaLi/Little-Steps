/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShopItem } from '../types/game';
import { SHOP_ITEMS } from '../data/shopCatalog';
import { CoinIcon, DecorationSprite } from './PixelSprites';
import { ShoppingBag, Check, Sparkles, Plus } from 'lucide-react';

interface ShopViewProps {
  coins: number;
  inventory: Record<string, number>;
  placedCountByItem: Record<string, number>;
  onBuyItem: (item: ShopItem) => void;
  onStartPlacement: (item: ShopItem) => void;
  onNavigate: (tab: 'town' | 'quests' | 'shop' | 'collection' | 'settings') => void;
}

export function ShopView({
  coins,
  inventory,
  placedCountByItem,
  onBuyItem,
  onStartPlacement,
  onNavigate,
}: ShopViewProps) {
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const handlePurchase = (item: ShopItem) => {
    if (coins < item.cost || buyingId) return;
    setBuyingId(item.id);

    onBuyItem(item);

    setTimeout(() => {
      setBuyingId(null);
    }, 400);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto p-2 sm:p-4 gap-4 overflow-y-auto">
      {/* Shop Header */}
      <div className="bg-[#FFFDF7] border-2 border-[#4A3B2C] rounded-xl p-4 shadow-[0_4px_0_0_#2B1F14] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#7A644D] font-medium mb-1">
            <ShoppingBag className="w-3.5 h-3.5 text-[#B87D4B]" />
            <span>VILLAGE NURSERY & WORKSHOP</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold font-pixel text-[#2E2419]">
            Decoration Shop
          </h2>
          <p className="text-xs text-[#635547] mt-0.5">
            Every decoration you purchase is yours permanently. Place, move, or store them at any time.
          </p>
        </div>

        {/* Current Coin Balance */}
        <div className="flex items-center gap-2 bg-[#FBF3DC] border-2 border-[#B8860B] px-3.5 py-2 rounded-lg shadow-sm">
          <CoinIcon className="w-5 h-5" />
          <div>
            <span className="text-[10px] text-[#7A5A18] block font-semibold">YOUR WALLET</span>
            <span className="font-pixel text-base font-bold text-[#7A4E08] tabular-nums">
              {coins} coins
            </span>
          </div>
        </div>
      </div>

      {/* 8 Shop Decorations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SHOP_ITEMS.map((item) => {
          const ownedTotal = inventory[item.id] || 0;
          const inTown = placedCountByItem[item.id] || 0;
          const inStorage = Math.max(0, ownedTotal - inTown);
          const canAfford = coins >= item.cost;
          const needed = item.cost - coins;
          const isBuying = buyingId === item.id;

          return (
            <div
              key={item.id}
              className="bg-[#FFFDF7] border-2 border-[#4A3B2C] rounded-xl p-3.5 flex flex-col justify-between shadow-[0_3px_0_0_#2B1F14] hover:shadow-[0_4px_0_0_#2B1F14] transition-shadow"
            >
              <div>
                {/* Item Artwork Showcase Box */}
                <div className="relative w-full aspect-square max-h-36 bg-[#EFE9DB] border-2 border-[#9E8B75] rounded-lg flex items-center justify-center p-2 mb-2.5 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#D8CEBC_1px,transparent_1px)] [background-size:10px_10px] opacity-60" />
                  <DecorationSprite itemId={item.id} size={56} className="relative z-10 drop-shadow-sm" />

                  {/* Owned Badge */}
                  {ownedTotal > 0 && (
                    <div className="absolute top-1.5 right-1.5 bg-[#4A3B2C] text-[#FFF9EE] text-[10px] font-pixel px-1.5 py-0.5 rounded shadow">
                      Owned: {ownedTotal}
                    </div>
                  )}
                </div>

                {/* Name & Cost */}
                <div className="flex items-start justify-between gap-1 mb-1">
                  <h3 className="font-bold text-sm text-[#2A1F14] font-pixel leading-tight">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1 bg-[#FAF2DC] border border-[#D9A932] px-2 py-0.5 rounded text-xs font-bold font-pixel text-[#7A4E08] shrink-0">
                    <span>{item.cost}</span>
                    <CoinIcon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <p className="text-[11px] text-[#635547] leading-relaxed mb-3">
                  {item.description}
                </p>
              </div>

              {/* Status & Purchase Action */}
              <div className="pt-2 border-t border-[#EFEAE0] flex flex-col gap-2">
                <div className="flex items-center justify-between text-[11px] text-[#7A6B58]">
                  <span>In town: {inTown}</span>
                  <span>Stored: {inStorage}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handlePurchase(item)}
                    disabled={!canAfford || isBuying}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold font-pixel flex items-center justify-center gap-1.5 transition-transform active:translate-y-0.5 ${
                      canAfford
                        ? 'bg-[#B87D4B] hover:bg-[#9F683B] text-white shadow-[0_2px_0_0_#5E3B1C]'
                        : 'bg-[#E5DDCF] text-[#8C7A65] cursor-not-allowed border border-[#C7BBAA]'
                    }`}
                  >
                    {isBuying ? (
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 animate-spin" />
                        Got it!
                      </span>
                    ) : canAfford ? (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Buy ({item.cost})</span>
                      </>
                    ) : (
                      <span>Need {needed} more</span>
                    )}
                  </button>

                  {inStorage > 0 && (
                    <button
                      onClick={() => {
                        onStartPlacement(item);
                        onNavigate('town');
                      }}
                      className="px-2.5 py-2 bg-[#5E8C61] hover:bg-[#4E7651] text-white rounded-lg text-xs font-bold font-pixel shadow-[0_2px_0_0_#2F4B31] transition-transform active:translate-y-0.5"
                      title="Place in Town"
                    >
                      Place
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
