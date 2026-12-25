/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COFFEE_SHOP_UPGRADE_COSTS, COFFEE_SHOP_STAGE_NAMES, COFFEE_SHOP_STAGE_DESCRIPTIONS } from '../data/shopCatalog';
import { CoffeeShopSprite, CoinIcon } from './PixelSprites';
import { X, Check, Hammer, Coffee, Sparkles } from 'lucide-react';

interface CoffeeShopModalProps {
  stage: number;
  coins: number;
  onUpgrade: () => void;
  onClose: () => void;
}

export function CoffeeShopModal({
  stage,
  coins,
  onUpgrade,
  onClose,
}: CoffeeShopModalProps) {
  const isMaxStage = stage >= 3;
  const nextStage = stage + 1;
  const nextCost = COFFEE_SHOP_UPGRADE_COSTS[nextStage] || 0;
  const canAfford = coins >= nextCost && !isMaxStage;
  const needed = nextCost - coins;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/55">
      <div className="relative w-full max-w-md bg-[#FFFDF7] border-4 border-[#3D2717] rounded-2xl shadow-[0_8px_0_0_#24150B] p-4 sm:p-5 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#EAE0D0] hover:bg-[#DCD0BC] text-[#3D2717] border border-[#8F7458]"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Title */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#7A644D] font-medium mb-0.5">
            <Coffee className="w-3.5 h-3.5 text-[#8A5A35]" />
            <span>TOWN LANDMARK PROJECT</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold font-pixel text-[#2E2419]">
            The Corner Coffee Shop
          </h2>
          <p className="text-xs text-[#635547] mt-0.5">
            A warm neighborhood sanctuary where warm drinks, fresh morning pastries, and quiet conversations will gather.
          </p>
        </div>

        {/* Coffee Shop Illustration */}
        <div className="relative w-full aspect-[4/3] bg-[#EBE0C7] border-2 border-[#8A6A48] rounded-xl flex items-center justify-center p-4 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#D6C6A5_1px,transparent_1px)] [background-size:12px_12px] opacity-70" />
          <div className="relative z-10 w-44 h-44 flex items-center justify-center">
            <CoffeeShopSprite stage={stage} />
          </div>

          <div className="absolute bottom-2 left-2 bg-[#3A291A]/85 text-[#FFF9EE] text-xs font-pixel px-2 py-1 rounded">
            {COFFEE_SHOP_STAGE_NAMES[stage]}
          </div>
        </div>

        {/* Description of current stage */}
        <div className="bg-[#F8F3E8] border border-[#D9CDB8] p-3 rounded-lg text-xs text-[#4F3F2E] leading-relaxed">
          {COFFEE_SHOP_STAGE_DESCRIPTIONS[stage]}
        </div>

        {/* Progression Steps (1, 2, 3) */}
        <div className="flex items-center justify-between gap-1 pt-1">
          {[1, 2, 3].map((step) => {
            const isCompleted = stage >= step;
            const isCurrentNext = stage + 1 === step;

            return (
              <div
                key={step}
                className={`flex-1 rounded-lg border-2 p-2 text-center transition-all ${
                  isCompleted
                    ? 'bg-[#EAF5E4] border-[#689E5A] text-[#2F5425]'
                    : isCurrentNext
                    ? 'bg-[#FFF9EA] border-[#D4A043] text-[#593E15] shadow-xs'
                    : 'bg-[#F2ECE0] border-[#C7BBAA] text-[#8C7A65] opacity-60'
                }`}
              >
                <div className="flex items-center justify-center gap-1 font-pixel text-xs font-bold mb-0.5">
                  {isCompleted ? <Check className="w-3.5 h-3.5 text-[#478237]" /> : <span>Stage {step}</span>}
                </div>
                <div className="text-[10px] truncate">
                  {step === 1 ? 'Foundation' : step === 2 ? 'Building' : 'Open Café'}
                </div>
                {!isCompleted && (
                  <div className="text-[10px] font-pixel text-[#7A5A18] mt-0.5 font-bold">
                    {COFFEE_SHOP_UPGRADE_COSTS[step]} coins
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Upgrade Action Footer */}
        <div className="pt-2 border-t border-[#EAE2D2] flex flex-col gap-2">
          {isMaxStage ? (
            <div className="bg-[#E7F5E1] border-2 border-[#5E9E56] rounded-xl p-3 text-center">
              <span className="font-pixel text-xs font-bold text-[#27591E] flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#E5A824]" />
                Café Complete & Permanently Open!
              </span>
              <p className="text-[11px] text-[#4F7348] mt-0.5">
                Your town has a bustling, cozy café. Congratulations on completing every step!
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-[#5D4E3E]">
                <span>Next upgrade cost:</span>
                <div className="flex items-center gap-1 font-pixel font-bold text-[#7A4E08]">
                  <span>{nextCost} coins</span>
                  <CoinIcon className="w-4 h-4" />
                </div>
              </div>

              <button
                onClick={onUpgrade}
                disabled={!canAfford}
                className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold font-pixel flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 ${
                  canAfford
                    ? 'bg-[#5E8C61] hover:bg-[#4E7651] text-white shadow-[0_4px_0_0_#2F4B31]'
                    : 'bg-[#E3DACB] text-[#8C7A65] border-2 border-[#C7BBAA] cursor-not-allowed'
                }`}
              >
                {canAfford ? (
                  <>
                    <Hammer className="w-4 h-4" />
                    <span>Begin Stage {nextStage} ({nextCost} coins)</span>
                  </>
                ) : (
                  <span>Need {needed} more coins for Stage {nextStage}</span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
