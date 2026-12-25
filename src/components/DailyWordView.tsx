/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DailyWordState } from '../types/game';
import { CoinIcon } from './PixelSprites';
import {
  DAILY_ANSWER_WORDS,
  WordEntry,
  validateWordGuess,
  isValidDictionaryGuess,
  ACCEPTED_GUESS_SET,
} from '../data/wordDictionary';
import {
  Sparkles,
  HelpCircle,
  RotateCcw,
  Check,
  ChevronLeft,
  Award,
  Lightbulb,
  Heart,
  Share2,
} from 'lucide-react';

interface DailyWordViewProps {
  todayDate: string;
  gold: number;
  dailyWordState?: DailyWordState;
  soundEnabled: boolean;
  onUpdateState: (newState: DailyWordState, goldAwarded?: number) => void;
  onClose: () => void;
}

export { DAILY_ANSWER_WORDS, validateWordGuess, isValidDictionaryGuess, ACCEPTED_GUESS_SET };
export type { WordEntry };

// Deterministic Word generator for calendar date
export function getDailyWordForDate(dateStr: string): WordEntry {
  // Hash the date string YYYY-MM-DD
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % DAILY_ANSWER_WORDS.length;
  return DAILY_ANSWER_WORDS[index];
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

export type LetterStatus = 'correct' | 'present' | 'absent';

/**
 * Standard Wordle two-pass duplicate-letter evaluation:
 * - Pass 1: Mark exact matches ('correct') at each index and decrement the count
 *   of that letter from available target letter frequencies.
 * - Pass 2: For any non-exact index, if the guessed letter still has remaining
 *   available occurrences in the target frequency pool, mark 'present' and decrement.
 *   Otherwise mark 'absent'.
 */
export function evaluateGuess(guess: string, target: string): LetterStatus[] {
  const result: LetterStatus[] = new Array(guess.length).fill('absent');
  const targetChars = target.toUpperCase().split('');
  const guessChars = guess.toUpperCase().split('');

  // Frequency count of target letters
  const availableLetterCounts: Record<string, number> = {};
  for (const ch of targetChars) {
    availableLetterCounts[ch] = (availableLetterCounts[ch] || 0) + 1;
  }

  // Pass 1: Identify all exact positional matches ('correct')
  for (let i = 0; i < guessChars.length; i++) {
    if (guessChars[i] === targetChars[i]) {
      result[i] = 'correct';
      availableLetterCounts[guessChars[i]]--;
    }
  }

  // Pass 2: Identify misplaced matches ('present') or unmatched ('absent')
  for (let i = 0; i < guessChars.length; i++) {
    if (result[i] !== 'correct') {
      const char = guessChars[i];
      if ((availableLetterCounts[char] || 0) > 0) {
        result[i] = 'present';
        availableLetterCounts[char]--;
      } else {
        result[i] = 'absent';
      }
    }
  }

  return result;
}

export interface SubmitDailyWordParams {
  currentGuess: string;
  guesses: string[];
  targetWord: string;
  clue: string;
  todayDate: string;
  status: 'playing' | 'won' | 'lost';
  hintUsed: boolean;
  revealedIndices: number[];
  rewardClaimed: boolean;
}

export interface SubmitDailyWordOutcome {
  accepted: boolean;
  errorMessage?: string;
  guesses: string[];
  status: 'playing' | 'won' | 'lost';
  rewardClaimed: boolean;
  goldToAward: number;
  nextState?: DailyWordState;
}

/**
 * Pure submission handler validating the guess against the offline English dictionary.
 * Invalid guesses never consume an attempt or mutate puzzle state.
 */
export function trySubmitDailyWordGuess(params: SubmitDailyWordParams): SubmitDailyWordOutcome {
  const {
    currentGuess,
    guesses,
    targetWord,
    clue,
    todayDate,
    status,
    hintUsed,
    revealedIndices,
    rewardClaimed,
  } = params;

  if (status !== 'playing') {
    return {
      accepted: false,
      guesses,
      status,
      rewardClaimed,
      goldToAward: 0,
    };
  }

  const validation = validateWordGuess(currentGuess);
  if (!validation.valid) {
    return {
      accepted: false,
      errorMessage: validation.message || 'Not in the word list.',
      guesses,
      status,
      rewardClaimed,
      goldToAward: 0,
    };
  }

  const normalizedGuess = validation.normalized;
  const normalizedTarget = targetWord.trim().toUpperCase();
  const newGuesses = [...guesses, normalizedGuess];
  const isWin = normalizedGuess === normalizedTarget;
  const isLoss = !isWin && newGuesses.length >= 6;
  const newStatus: 'playing' | 'won' | 'lost' = isWin ? 'won' : isLoss ? 'lost' : 'playing';

  let goldToAward = 0;
  if ((isWin || isLoss) && !rewardClaimed) {
    if (isWin) {
      if (newGuesses.length <= 2) goldToAward = 100;
      else if (newGuesses.length <= 4) goldToAward = 75;
      else goldToAward = 50;
    } else {
      goldToAward = 10; // Encouragement gold
    }
  }

  const nextRewardClaimed = isWin || isLoss ? true : rewardClaimed;
  const nextState: DailyWordState = {
    lastPlayedDate: todayDate,
    word: normalizedTarget,
    clue,
    guesses: newGuesses,
    status: newStatus,
    hintUsed,
    revealedIndices,
    rewardClaimed: nextRewardClaimed,
    goldEarned: goldToAward,
  };

  return {
    accepted: true,
    guesses: newGuesses,
    status: newStatus,
    rewardClaimed: nextRewardClaimed,
    goldToAward,
    nextState,
  };
}

export function DailyWordView({
  todayDate,
  gold,
  dailyWordState,
  soundEnabled,
  onUpdateState,
  onClose,
}: DailyWordViewProps) {
  const dailyTarget = getDailyWordForDate(todayDate);
  const targetWord = dailyTarget.word.toUpperCase();

  // Initialize or resume state for today
  const [currentGuess, setCurrentGuess] = useState('');
  const [guesses, setGuesses] = useState<string[]>(
    dailyWordState?.lastPlayedDate === todayDate ? dailyWordState.guesses : []
  );
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>(
    dailyWordState?.lastPlayedDate === todayDate ? dailyWordState.status : 'playing'
  );
  const [hintUsed, setHintUsed] = useState<boolean>(
    dailyWordState?.lastPlayedDate === todayDate ? dailyWordState.hintUsed : false
  );
  const [revealedIndices, setRevealedIndices] = useState<number[]>(
    dailyWordState?.lastPlayedDate === todayDate ? dailyWordState.revealedIndices : []
  );
  const [rewardClaimed, setRewardClaimed] = useState<boolean>(
    dailyWordState?.lastPlayedDate === todayDate ? dailyWordState.rewardClaimed : false
  );
  const [message, setMessage] = useState<string | null>(null);
  const messageTimeoutRef = useRef<number | null>(null);

  const showTimedMessage = useCallback((text: string, durationMs: number = 1800) => {
    setMessage(text);
    if (messageTimeoutRef.current !== null) {
      window.clearTimeout(messageTimeoutRef.current);
    }
    messageTimeoutRef.current = window.setTimeout(() => {
      setMessage(null);
      messageTimeoutRef.current = null;
    }, durationMs);
  }, []);

  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current !== null) {
        window.clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  // Sync state if props change
  useEffect(() => {
    if (dailyWordState && dailyWordState.lastPlayedDate === todayDate) {
      setGuesses(dailyWordState.guesses);
      setStatus(dailyWordState.status);
      setHintUsed(dailyWordState.hintUsed);
      setRevealedIndices(dailyWordState.revealedIndices);
      setRewardClaimed(dailyWordState.rewardClaimed);
    }
  }, [dailyWordState, todayDate]);

  // Evaluated statuses for all submitted guesses
  const evaluatedGuesses = React.useMemo(() => {
    return guesses.map((g) => evaluateGuess(g, targetWord));
  }, [guesses, targetWord]);

  // Keyboard letter color map with best-known state priority: correct > present > absent
  const keyStatusMap: Record<string, LetterStatus> = {};
  guesses.forEach((guess, rowIdx) => {
    const statuses = evaluatedGuesses[rowIdx] || evaluateGuess(guess, targetWord);
    guess.toUpperCase().split('').forEach((letter, idx) => {
      const result = statuses[idx];
      const prev = keyStatusMap[letter];
      if (result === 'correct') {
        keyStatusMap[letter] = 'correct';
      } else if (result === 'present' && prev !== 'correct') {
        keyStatusMap[letter] = 'present';
      } else if (result === 'absent' && !prev) {
        keyStatusMap[letter] = 'absent';
      }
    });
  });

  const handleKeyPress = useCallback(
    (key: string) => {
      if (status !== 'playing') return;

      if (key === 'ENTER') {
        const outcome = trySubmitDailyWordGuess({
          currentGuess,
          guesses,
          targetWord,
          clue: dailyTarget.clue,
          todayDate,
          status,
          hintUsed,
          revealedIndices,
          rewardClaimed,
        });

        if (!outcome.accepted || !outcome.nextState) {
          showTimedMessage(outcome.errorMessage || 'Not in the word list.', 1800);
          return;
        }

        setGuesses(outcome.guesses);
        setStatus(outcome.status);
        setCurrentGuess('');
        setMessage(null);

        if (outcome.status === 'won' || outcome.status === 'lost') {
          setRewardClaimed(true);
        }

        onUpdateState(
          outcome.nextState,
          outcome.goldToAward > 0 ? outcome.goldToAward : undefined
        );
      } else if (key === 'BACK' || key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (/^[A-Z]$/.test(key)) {
        if (currentGuess.length < 5) {
          setCurrentGuess((prev) => prev + key);
        }
      }
    },
    [
      currentGuess,
      guesses,
      status,
      targetWord,
      rewardClaimed,
      todayDate,
      dailyTarget.clue,
      hintUsed,
      revealedIndices,
      onUpdateState,
      showTimedMessage,
    ]
  );

  // Physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'Enter') {
        handleKeyPress('ENTER');
      } else if (e.key === 'Backspace') {
        handleKeyPress('BACK');
      } else {
        const char = e.key.toUpperCase();
        if (/^[A-Z]$/.test(char)) {
          handleKeyPress(char);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]);

  // Hint logic: reveals one unrevealed correct letter
  const handleUseHint = () => {
    if (hintUsed || status !== 'playing') return;

    // Find indices not yet revealed or guessed correctly
    const unrevealed: number[] = [];
    for (let i = 0; i < 5; i++) {
      if (!revealedIndices.includes(i)) {
        unrevealed.push(i);
      }
    }

    if (unrevealed.length === 0) return;
    const pickedIndex = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    const newRevealed = [...revealedIndices, pickedIndex];

    setHintUsed(true);
    setRevealedIndices(newRevealed);

    const nextState: DailyWordState = {
      lastPlayedDate: todayDate,
      word: targetWord,
      clue: dailyTarget.clue,
      guesses,
      status,
      hintUsed: true,
      revealedIndices: newRevealed,
      rewardClaimed,
      goldEarned: 0,
    };
    onUpdateState(nextState);

    showTimedMessage(`Hint: Letter #${pickedIndex + 1} is "${targetWord[pickedIndex]}"!`, 3000);
  };

  return (
    <div className="max-w-md mx-auto w-full space-y-3.5 sm:space-y-4 select-none pb-28 md:pb-8 px-1 touch-pan-y">
      {/* Top Header Card */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-4.5 shadow-[0_4px_16px_rgba(101,91,89,0.04)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#7A6B58] hover:text-[#433835] transition-all min-h-[38px] flex items-center justify-center"
            title="Return to Today"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base sm:text-lg">🌿</span>
              <h1 className="font-display text-sm sm:text-base font-bold text-[#433835]">
                Daily Cozy Word
              </h1>
            </div>
            <span className="text-[11px] text-[#8F817E]">
              {new Date().toLocaleDateString(undefined, {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Hint Button */}
          <button
            onClick={handleUseHint}
            disabled={hintUsed || status !== 'playing'}
            className={`px-2.5 py-1.5 rounded-xl font-display text-xs font-bold border flex items-center gap-1 transition-all min-h-[36px] ${
              hintUsed
                ? 'bg-[#FAF4EB] text-[#8F817E] border-[#EAE0D0] opacity-60 cursor-not-allowed'
                : 'bg-[#FFF0BD] hover:bg-[#FDE89D] text-[#7E570C] border-[#F5DE88] shadow-xs active:scale-95'
            }`}
            title={hintUsed ? 'Hint already revealed' : 'Reveal one letter'}
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#F5C75A]" />
            <span>{hintUsed ? 'Hint Used' : 'Clue'}</span>
          </button>

          {/* Gold Wallet Badge */}
          <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#7E570C] bg-[#FFF0BD]/80 px-2.5 py-1 rounded-xl border border-[#F5DE88]">
            <CoinIcon className="w-3.5 h-3.5" />
            <span>{gold}</span>
          </div>
        </div>
      </div>

      {/* Thematic Clue Banner */}
      <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-2.5 sm:p-3 text-xs text-[#7A6B58] flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[#F5C75A] shrink-0" />
        <span className="leading-snug">
          <strong>Daily Theme:</strong> {dailyTarget.clue}
        </span>
      </div>

      {/* Floating Alert Message */}
      {message && (
        <div className="p-2 rounded-xl bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE] text-xs font-display font-bold text-center animate-fade-in shadow-xs">
          {message}
        </div>
      )}

      {/* 6-Row Guessing Grid */}
      <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-5 shadow-xs space-y-1.5 flex flex-col items-center">
        {Array.from({ length: 6 }).map((_, rowIdx) => {
          const guess = guesses[rowIdx];
          const isCurrentRow = rowIdx === guesses.length && status === 'playing';

          return (
            <div key={rowIdx} className="flex items-center gap-1.5 sm:gap-2">
              {Array.from({ length: 5 }).map((_, colIdx) => {
                let letter = '';
                let tileClass = 'bg-[#FAF4EB]/60 border-[#EAE0D0] text-[#433835]';

                if (guess) {
                  letter = guess[colIdx];
                  const res = evaluatedGuesses[rowIdx]?.[colIdx] ?? 'absent';
                  if (res === 'correct') {
                    tileClass = 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B] font-bold shadow-xs';
                  } else if (res === 'present') {
                    tileClass = 'bg-[#FFF0BD] border-[#F5DE88] text-[#7E570C] font-bold shadow-xs';
                  } else {
                    tileClass = 'bg-[#F0EBE1] border-[#DDD5C7] text-[#8F817E]';
                  }
                } else if (isCurrentRow) {
                  letter = currentGuess[colIdx] || '';
                  if (letter) {
                    tileClass = 'bg-[#FFFFFF] border-[#8F3E57] text-[#433835] font-bold shadow-xs scale-105';
                  } else if (revealedIndices.includes(colIdx)) {
                    letter = targetWord[colIdx];
                    tileClass = 'bg-[#FFF8EE] border-dashed border-[#F5C75A] text-[#F5A623] opacity-75';
                  }
                } else if (revealedIndices.includes(colIdx) && rowIdx > guesses.length) {
                  letter = targetWord[colIdx];
                  tileClass = 'bg-[#FAF4EB]/40 border-dashed border-[#EAE0D0] text-[#B8A699] opacity-50';
                }

                return (
                  <div
                    key={colIdx}
                    className={`w-11 h-11 sm:w-13 sm:h-13 rounded-2xl border-2 flex items-center justify-center text-base sm:text-lg font-display transition-all ${tileClass}`}
                  >
                    {letter}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Game Outcome Celebration Card */}
      {status !== 'playing' && (
        <div
          className={`p-4 rounded-3xl border text-center space-y-2.5 animate-scale-up ${
            status === 'won'
              ? 'bg-[#F4FAF5] border-[#BEDDC7]'
              : 'bg-[#FAF4EB] border-[#EAE0D0]'
          }`}
        >
          <div className="text-2xl sm:text-3xl">
            {status === 'won' ? '🎉' : '🌻'}
          </div>
          <div className="font-display text-base font-bold text-[#433835]">
            {status === 'won' ? 'Magnificent! Word Solved!' : `Today's Word: ${targetWord}`}
          </div>
          <p className="text-xs text-[#7A6B58] max-w-xs mx-auto leading-relaxed">
            {status === 'won'
              ? `You uncovered "${targetWord}" in ${guesses.length} ${
                  guesses.length === 1 ? 'attempt' : 'attempts'
                }! Reward added to your wallet.`
              : `Thank you for taking this mindful moment today! Enjoy a friendly 10 Gold reward.`}
          </p>

          <div className="flex items-center justify-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] text-xs font-bold font-display">
              <Award className="w-3.5 h-3.5" />
              <span>
                {status === 'won'
                  ? guesses.length <= 2
                    ? '+100 Gold Earned'
                    : guesses.length <= 4
                    ? '+75 Gold Earned'
                    : '+50 Gold Earned'
                  : '+10 Gold Earned'}
              </span>
            </span>
          </div>

          <div className="pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-[#433835] hover:bg-[#332A28] text-white font-display font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95"
            >
              Back to Village
            </button>
          </div>
        </div>
      )}

      {/* Virtual On-Screen Mobile Keyboard */}
      <div className="space-y-1.5 max-w-full overflow-hidden pt-1">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center items-center gap-1 sm:gap-1.5">
            {row.map((k) => {
              const keyStatus = keyStatusMap[k];
              const isAction = k === 'ENTER' || k === 'BACK';

              let keyStyle =
                'bg-[#FFFFFF] border-[#EAE0D0] text-[#433835] hover:bg-[#FAF4EB]';
              if (keyStatus === 'correct') {
                keyStyle = 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B] font-bold';
              } else if (keyStatus === 'present') {
                keyStyle = 'bg-[#FFF0BD] border-[#F5DE88] text-[#7E570C] font-bold';
              } else if (keyStatus === 'absent') {
                keyStyle = 'bg-[#EAE0D0] border-[#DDD5C7] text-[#A89A97]';
              }

              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleKeyPress(k)}
                  className={`h-11 sm:h-12 rounded-xl border text-xs sm:text-sm font-display font-bold transition-all active:scale-95 flex items-center justify-center ${
                    isAction
                      ? 'px-2.5 sm:px-3.5 text-[11px] sm:text-xs bg-[#FAF4EB] border-[#D9CDBB] text-[#433835]'
                      : 'w-8 sm:w-9.5'
                  } ${keyStyle}`}
                >
                  {k === 'BACK' ? '⌫' : k}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
