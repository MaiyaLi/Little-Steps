/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Customer } from '../types/game';
import { CoinIcon } from './PixelSprites';
import {
  Users,
  Check,
  Clock,
  Heart,
} from 'lucide-react';
import { DoodleFlower, DoodleStar } from './CuteDoodles';

interface CustomersViewProps {
  customers: Customer[];
  activeCustomerId: string | null;
  onAcceptChallenge: (customerId: string) => void;
  onDeclineChallenge: (customerId: string) => void;
  onCompleteChallenge: (customerId: string) => void;
  onMissChallenge: (customerId: string) => void;
}

export function CustomersView({
  customers,
  activeCustomerId,
  onAcceptChallenge,
  onDeclineChallenge,
  onCompleteChallenge,
  onMissChallenge,
}: CustomersViewProps) {
  const [selectedCustId, setSelectedCustId] = useState<string | null>(
    activeCustomerId || (customers[0]?.id ?? null)
  );

  const selectedCustomer = customers.find((c) => c.id === selectedCustId) || customers[0];

  const getStatusBadge = (status: Customer['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-display font-bold bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] flex items-center gap-1">
            <Check className="w-3 h-3" />
            Completed (+20G)
          </span>
        );
      case 'missed':
        return (
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-display font-bold bg-[#FAF4EB] text-[#8C5D2A] border border-[#EAE0D0] flex items-center gap-1">
            <Heart className="w-3 h-3" />
            Rested (+5G)
          </span>
        );
      case 'accepted':
        return (
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-display font-bold bg-[#DDECF9] text-[#345F8B] border border-[#B7D3EE] flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Active Step
          </span>
        );
      case 'declined':
        return (
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-display font-medium bg-[#FAF4EB] text-[#7A6B58]">
            Greeted
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-display font-bold bg-[#FFF0BD]/80 text-[#7E570C] border border-[#F5DE88]">
            Visiting
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto p-2 sm:p-4 gap-4 select-none touch-pan-y">
      {/* Header Banner */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#8F817E] font-medium mb-1">
            <Users className="w-3.5 h-3.5 text-[#588B69]" />
            <span>DAILY CAFÉ PATRONS</span>
          </div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold font-display text-[#433835]">
              Daily Customers & Tiny Challenges
            </h2>
            <DoodleFlower className="w-4 h-4 text-[#F7AEC3]" />
          </div>
          <p className="text-xs text-[#7A6B58] mt-1 max-w-xl">
            Visiting friends bring cozy greetings and optional tiny real-life steps. Even if you choose to rest, you receive a gentle 5 Gold consolation reward.
          </p>
        </div>

        <div className="bg-[#FAF4EB] border border-[#EAE0D0] px-4 py-2.5 rounded-2xl text-right">
          <span className="text-[11px] text-[#8F817E] block font-medium">Visiting Today</span>
          <span className="text-sm font-bold font-display text-[#433835]">
            3 Town Patrons
          </span>
        </div>
      </div>

      {/* Customer Selection Row */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {customers.map((cust) => {
          const isSelected = cust.id === selectedCustomer?.id;

          return (
            <button
              key={cust.id}
              onClick={() => setSelectedCustId(cust.id)}
              className={`p-3.5 rounded-3xl border flex flex-col items-center gap-2 transition-all text-center min-h-[110px] ${
                isSelected
                  ? 'bg-[#FFFFFF] border-[#D4C3EF] shadow-[0_4px_16px_rgba(101,91,89,0.08)] scale-[1.02]'
                  : 'bg-[#FAF4EB] border-[#EAE0D0] hover:bg-[#FFFFFF]'
              }`}
            >
              {/* Stylized Avatar Silhouette */}
              <div
                className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center font-display text-sm font-bold shadow-xs relative"
                style={{ backgroundColor: cust.avatarColor }}
              >
                <div
                  className="w-4 h-4 rounded-full absolute -bottom-0.5 -right-0.5 border border-white"
                  style={{ backgroundColor: cust.shirtColor }}
                />
                <span className="text-[#36261A]">{cust.name[0]}</span>
              </div>

              <div className="min-w-0 w-full">
                <span className="text-xs font-bold font-display text-[#433835] block truncate">
                  {cust.name}
                </span>
                <span className="text-[10px] text-[#8F817E] block truncate">
                  {cust.title}
                </span>
              </div>

              {getStatusBadge(cust.status)}
            </button>
          );
        })}
      </div>

      {/* Detailed Customer Interaction Card */}
      {selectedCustomer && (
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 sm:p-6 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex flex-col gap-4">
          {/* Header & Bio */}
          <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#F5EFE6]">
            <div className="flex items-center gap-3">
              <div
                className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center font-display text-lg font-bold shadow-xs"
                style={{ backgroundColor: selectedCustomer.avatarColor }}
              >
                <span className="text-[#36261A]">{selectedCustomer.name[0]}</span>
              </div>

              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#433835]">
                  {selectedCustomer.name}
                </h3>
                <span className="text-xs text-[#8F817E] font-medium block">
                  {selectedCustomer.title}
                </span>
                <p className="text-xs text-[#7A6B58] mt-0.5 italic">
                  {selectedCustomer.bio}
                </p>
              </div>
            </div>

            {getStatusBadge(selectedCustomer.status)}
          </div>

          {/* Dialogue Bubble */}
          <div className="bg-[#FAF4EB] border border-[#EAE0D0] p-4 rounded-2xl text-xs sm:text-sm text-[#433835] leading-relaxed">
            <p>“{selectedCustomer.greeting}”</p>
          </div>

          {/* Tiny Challenge Box */}
          <div className="bg-[#FFF8F3] border border-[#FCE2D2] p-4 sm:p-5 rounded-2xl flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-display text-xs sm:text-sm font-bold text-[#94491D]">
                <DoodleStar className="w-4 h-4 text-[#F5C75A]" />
                <span>Tiny Real-Life Step: {selectedCustomer.challengeTitle}</span>
              </div>

              <div className="flex items-center gap-1 bg-[#FFF0BD]/80 border border-[#F5DE88] px-2.5 py-1 rounded-xl text-xs font-bold font-display text-[#7E570C]">
                <span>+{selectedCustomer.successRewardGold}</span>
                <CoinIcon className="w-3.5 h-3.5" />
              </div>
            </div>

            <p className="text-xs text-[#7A6B58] leading-relaxed">
              {selectedCustomer.challengeDescription}
            </p>

            <div className="flex items-center gap-3 text-[11px] text-[#8F817E] pt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#B2A59E]" />
                Est. {selectedCustomer.challengeDurationMinutes} mins
              </span>
              <span>·</span>
              <span>Completely optional</span>
              <span>·</span>
              <span>No deadlines or pressure</span>
            </div>
          </div>

          {/* Challenge Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#F5EFE6]">
            {selectedCustomer.status === 'available' && (
              <>
                <button
                  onClick={() => onDeclineChallenge(selectedCustomer.id)}
                  className="px-4 py-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#655B59] rounded-2xl text-xs font-bold font-display border border-[#EAE0D0] transition-colors min-h-[40px]"
                >
                  Just Say Hello
                </button>

                <button
                  onClick={() => onAcceptChallenge(selectedCustomer.id)}
                  disabled={activeCustomerId !== null && activeCustomerId !== selectedCustomer.id}
                  className={`px-4 py-2 text-white rounded-2xl text-xs font-bold font-display shadow-xs transition-all active:scale-95 min-h-[40px] ${
                    activeCustomerId && activeCustomerId !== selectedCustomer.id
                      ? 'bg-[#A8A096] cursor-not-allowed'
                      : 'bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7]'
                  }`}
                >
                  {activeCustomerId && activeCustomerId !== selectedCustomer.id
                    ? 'Another Step In Progress'
                    : 'Try This Step'}
                </button>
              </>
            )}

            {selectedCustomer.status === 'accepted' && (
              <div className="flex items-center justify-between w-full gap-2.5">
                <button
                  onClick={() => onMissChallenge(selectedCustomer.id)}
                  className="px-4 py-2 bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#8C5D2A] rounded-2xl text-xs font-bold font-display border border-[#EAE0D0] transition-colors min-h-[40px]"
                >
                  Rest for Now (+5 Gold)
                </button>

                <button
                  onClick={() => onCompleteChallenge(selectedCustomer.id)}
                  className="px-5 py-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] rounded-2xl text-xs font-bold font-display shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[42px]"
                >
                  <Check className="w-4 h-4" />
                  <span>I Finished It! (+{selectedCustomer.successRewardGold}G)</span>
                </button>
              </div>
            )}

            {selectedCustomer.status === 'completed' && (
              <div className="w-full text-center text-xs text-[#285E3B] bg-[#EDF7F0] border border-[#BEDDC7] py-2.5 rounded-2xl font-medium">
                “That little step counts. Thank you for your warmth today!”
              </div>
            )}

            {selectedCustomer.status === 'missed' && (
              <div className="w-full text-center text-xs text-[#7A6B58] bg-[#FAF4EB] border border-[#EAE0D0] py-2.5 rounded-2xl font-medium">
                “That's okay. Some days are harder than others. Thanks for trying.”
              </div>
            )}

            {selectedCustomer.status === 'declined' && (
              <div className="w-full text-center text-xs text-[#7A6B58] bg-[#FAF4EB] border border-[#EAE0D0] py-2.5 rounded-2xl font-medium">
                “No problem at all! Feel free to say hi anytime you’re resting.”
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
