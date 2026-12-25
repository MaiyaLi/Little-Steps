/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import { X, Sparkles, CheckCircle2, Info, Award } from 'lucide-react';
import { CoinIcon } from './PixelSprites';
import { DoodleFlower, DoodleStar } from './CuteDoodles';

export interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  coinBonus?: number;
  type: 'quest' | 'milestone' | 'shop' | 'building' | 'info';
}

const DISMISSED_STORAGE_KEY = 'little_steps_dismissed_notifications';

function getDismissedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(DISMISSED_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveDismissedId(id: string) {
  try {
    const current = getDismissedIds();
    current.add(id);
    const arr = Array.from(current).slice(-100);
    localStorage.setItem(DISMISSED_STORAGE_KEY, JSON.stringify(arr));
  } catch {
    // Ignore storage errors
  }
}

export function CelebrationToast({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null;
  onDismiss: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);

  const handleDismiss = useCallback(() => {
    if (!toast) return;
    saveDismissedId(toast.id);
    setIsDismissing(true);
    setVisible(false);
    setTimeout(() => {
      setIsDismissing(false);
      onDismiss();
    }, 280);
  }, [toast, onDismiss]);

  useEffect(() => {
    if (toast) {
      const dismissed = getDismissedIds();
      if (dismissed.has(toast.id)) {
        onDismiss();
        return;
      }

      setIsDismissing(false);
      setVisible(true);

      const timer = setTimeout(() => {
        handleDismiss();
      }, 6500);

      return () => clearTimeout(timer);
    } else {
      setVisible(false);
    }
  }, [toast, handleDismiss, onDismiss]);

  if (!toast) return null;

  const renderIcon = () => {
    if (toast.coinBonus && toast.coinBonus > 0) {
      return <CoinIcon className="w-5 h-5 animate-bounce" />;
    }
    switch (toast.type) {
      case 'quest':
        return <CheckCircle2 className="w-5 h-5 text-[#285E3B]" />;
      case 'milestone':
        return <DoodleStar className="w-5 h-5 text-[#D4981C]" />;
      case 'shop':
        return <Sparkles className="w-5 h-5 text-[#8F3E57]" />;
      case 'building':
        return <DoodleFlower className="w-5 h-5 text-[#93481E]" />;
      default:
        return <Info className="w-5 h-5 text-[#345F8B]" />;
    }
  };

  const getContainerBg = () => {
    switch (toast.type) {
      case 'quest':
        return 'bg-[#DDF0E3] border-[#BEDDC7]';
      case 'milestone':
        return 'bg-[#FFF0BD] border-[#F5DE88]';
      case 'shop':
        return 'bg-[#F7DDE5] border-[#F2C1CE]';
      case 'building':
        return 'bg-[#FFE4D1] border-[#F8C6A5]';
      default:
        return 'bg-[#DDECF9] border-[#B7D3EE]';
    }
  };

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-[92%] transition-all duration-300 pointer-events-auto ${
        visible && !isDismissing
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
      }`}
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-4 shadow-[0_8px_30px_rgba(101,91,89,0.12)] flex items-center justify-between gap-3 cursor-default"
      >
        {/* Left: Type Icon & Text */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className={`w-10 h-10 rounded-2xl ${getContainerBg()} border flex items-center justify-center shrink-0 shadow-xs`}>
            {renderIcon()}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs sm:text-sm font-bold text-[#433835] font-display truncate">
              {toast.title}
            </h4>
            {toast.subtitle && (
              <p className="text-xs text-[#7A6B58] line-clamp-2 mt-0.5 font-sans">
                {toast.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Right: Coin bonus pill & Explicit Dismiss 'X' Button */}
        <div className="flex items-center gap-2 shrink-0">
          {toast.coinBonus !== undefined && toast.coinBonus > 0 && (
            <div className="flex items-center gap-1 bg-[#FFF0BD]/90 border border-[#F5DE88] px-2.5 py-1 rounded-xl text-xs font-bold font-display text-[#7E570C]">
              <span>+{toast.coinBonus}</span>
              <CoinIcon className="w-3.5 h-3.5" />
            </div>
          )}

          {/* Explicit 'X' Dismiss Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDismiss();
            }}
            aria-label="Dismiss notification"
            title="Dismiss notification"
            className="w-8 h-8 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] active:scale-95 text-[#7A6B58] border border-[#EAE0D0] flex items-center justify-center transition-all cursor-pointer min-h-[32px] min-w-[32px]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
