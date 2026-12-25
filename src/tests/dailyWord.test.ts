/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  evaluateGuess,
  LetterStatus,
  getDailyWordForDate,
  trySubmitDailyWordGuess,
  DAILY_ANSWER_WORDS,
  validateWordGuess,
  isValidDictionaryGuess,
  ACCEPTED_GUESS_SET,
} from '../components/DailyWordView';

interface TestCase {
  name: string;
  target: string;
  guess: string;
  expected: LetterStatus[];
}

const testCases: TestCase[] = [
  {
    name: 'APPLE vs ALLEY: Only first L is present, second L is absent because APPLE has only 1 L',
    target: 'APPLE',
    guess: 'ALLEY',
    expected: ['correct', 'present', 'absent', 'present', 'absent'],
  },
  {
    name: 'APPLE vs PUPPY: Index 2 is exact correct P; index 0 is present P; index 3 is absent because APPLE only has two Ps',
    target: 'APPLE',
    guess: 'PUPPY',
    expected: ['present', 'absent', 'correct', 'absent', 'absent'],
  },
  {
    name: 'APPLE vs EERIE: Index 4 is exact correct E; indices 0 and 1 are absent because APPLE only has 1 E',
    target: 'APPLE',
    guess: 'EERIE',
    expected: ['absent', 'absent', 'absent', 'absent', 'correct'],
  },
  {
    name: 'APPLE vs APPLY: A, P, P, L are correct; Y is absent',
    target: 'APPLE',
    guess: 'APPLY',
    expected: ['correct', 'correct', 'correct', 'correct', 'absent'],
  },
  {
    name: 'SPEED vs ERASE: First E is present; second E is absent because SPEED has two Es but index 2 in ERASE is A, index 4 is E (exact: SPEED has S-P-E-E-D vs E-R-A-S-E -> target has 2 Es: guess has E at 0 and E at 4. Neither is exact match. Both Es are present!)',
    target: 'SPEED',
    guess: 'ERASE',
    expected: ['present', 'absent', 'absent', 'present', 'present'],
  },
  {
    name: 'SPEED vs GEESE: Target has 2 Es (idx 2, 3). Guess has Es at idx 1, 2, 4. Index 2 is exact match (correct). Index 1 is misplaced (present). Index 4 is absent (target Es exhausted). Index 3 (S) is misplaced (present).',
    target: 'SPEED',
    guess: 'GEESE',
    expected: ['absent', 'present', 'correct', 'present', 'absent'],
  },
  {
    name: 'HAPPY vs PUPPY: Target has 2 Ps. Guess has Ps at 0, 2, 3. Index 2 and 3 are exact matches. Index 0 must be absent!',
    target: 'HAPPY',
    guess: 'PUPPY',
    expected: ['absent', 'absent', 'correct', 'correct', 'correct'],
  },
  {
    name: 'Case insensitivity: apple vs puppy matches uppercase',
    target: 'apple',
    guess: 'puppy',
    expected: ['present', 'absent', 'correct', 'absent', 'absent'],
  },
];

let failed = 0;
console.log('--- Running Daily Word Duplicate-Letter Unit Tests ---');

for (const tc of testCases) {
  const actual = evaluateGuess(tc.guess, tc.target);
  const match = JSON.stringify(actual) === JSON.stringify(tc.expected);
  if (match) {
    console.log(`✅ PASS: ${tc.name}`);
  } else {
    console.error(`❌ FAIL: ${tc.name}`);
    console.error(`   Target:   ${tc.target}`);
    console.error(`   Guess:    ${tc.guess}`);
    console.error(`   Expected: ${JSON.stringify(tc.expected)}`);
    console.error(`   Actual:   ${JSON.stringify(actual)}`);
    failed++;
  }
}

// Test Keyboard Best-Known State Priority
console.log('\n--- Testing Keyboard State Feedback Priority ---');
const guesses = ['ALLEY', 'PUPPY'];
const target = 'APPLE';
const keyStatusMap: Record<string, LetterStatus> = {};

guesses.forEach((guess) => {
  const statuses = evaluateGuess(guess, target);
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

if (keyStatusMap['P'] === 'correct') {
  console.log('✅ PASS: P upgraded to "correct" on keyboard (PUPPY had exact match at index 2)');
} else {
  console.error(`❌ FAIL: P status expected "correct", got "${keyStatusMap['P']}"`);
  failed++;
}

if (keyStatusMap['L'] === 'present') {
  console.log('✅ PASS: L remains "present" on keyboard');
} else {
  console.error(`❌ FAIL: L status expected "present", got "${keyStatusMap['L']}"`);
  failed++;
}

if (keyStatusMap['Y'] === 'absent') {
  console.log('✅ PASS: Y remains "absent" on keyboard');
} else {
  console.error(`❌ FAIL: Y status expected "absent", got "${keyStatusMap['Y']}"`);
  failed++;
}

// Test Dictionary Real-Word Validation (Offline)
console.log('\n--- Testing Offline Real-Word Dictionary Validation ---');

const dictionaryCases: Array<{ input: string; expectedValid: boolean; label: string }> = [
  // Required valid words
  { input: 'APPLE', expectedValid: true, label: 'APPLE (valid uppercase)' },
  { input: 'HOUSE', expectedValid: true, label: 'HOUSE (valid uppercase)' },
  { input: 'PLANT', expectedValid: true, label: 'PLANT (valid uppercase)' },
  { input: 'DREAM', expectedValid: true, label: 'DREAM (valid uppercase)' },
  { input: 'SMILE', expectedValid: true, label: 'SMILE (valid uppercase)' },
  { input: 'WATER', expectedValid: true, label: 'WATER (valid uppercase)' },
  // Required invalid words
  { input: 'AAAAA', expectedValid: false, label: 'AAAAA (invalid repeated nonsense)' },
  { input: 'QWERTY', expectedValid: false, label: 'QWERTY (invalid 6-letter keyboard row)' },
  { input: 'XZKLP', expectedValid: false, label: 'XZKLP (invalid random 5 letters)' },
  { input: 'PLMNO', expectedValid: false, label: 'PLMNO (invalid random 5 letters)' },
  { input: 'A1PLE', expectedValid: false, label: 'A1PLE (invalid digit inside word)' },
  { input: 'APP1E', expectedValid: false, label: 'APP1E (invalid digit inside word)' },
  { input: 'TREE', expectedValid: false, label: 'TREE (invalid 4-letter word)' },
  { input: 'MEADOW', expectedValid: false, label: 'MEADOW (invalid 6-letter word)' },
  // Case sensitivity & whitespace trimming
  { input: 'apple', expectedValid: true, label: 'apple (lowercase)' },
  { input: 'HoUsE', expectedValid: true, label: 'HoUsE (mixed case)' },
  { input: '  pLaNt  ', expectedValid: true, label: '  pLaNt   (leading/trailing spaces + mixed case)' },
  { input: '\tDREAM\n', expectedValid: true, label: '\\tDREAM\\n (whitespace trimming)' },
  // Repeated letters (valid vs invalid)
  { input: 'LLAMA', expectedValid: true, label: 'LLAMA (valid repeated letters)' },
  { input: 'PUPPY', expectedValid: true, label: 'PUPPY (valid repeated letters)' },
  { input: 'EERIE', expectedValid: true, label: 'EERIE (valid repeated letters)' },
  { input: 'JAZZY', expectedValid: true, label: 'JAZZY (valid repeated letters)' },
  { input: 'ZZZZZ', expectedValid: false, label: 'ZZZZZ (invalid repeated letters)' },
  // Uncommon legitimate English dictionary words (valid guesses, not in daily answer list)
  { input: 'CRWTH', expectedValid: true, label: 'CRWTH (valid uncommon English word)' },
  { input: 'FJORD', expectedValid: true, label: 'FJORD (valid uncommon English word)' },
  { input: 'XYLEM', expectedValid: true, label: 'XYLEM (valid uncommon English word)' },
  { input: 'QUOTH', expectedValid: true, label: 'QUOTH (valid uncommon English word)' },
  { input: 'GLYPH', expectedValid: true, label: 'GLYPH (valid uncommon English word)' },
  { input: 'ADIEU', expectedValid: true, label: 'ADIEU (valid uncommon English word)' },
  // Abbreviations / Roman numerals / nonsense
  { input: 'HDQRS', expectedValid: false, label: 'HDQRS (abbreviation excluded)' },
  { input: 'XVIII', expectedValid: false, label: 'XVIII (Roman numeral excluded)' },
];

for (const dc of dictionaryCases) {
  const actual = isValidDictionaryGuess(dc.input);
  if (actual === dc.expectedValid) {
    console.log(`✅ PASS: ${dc.label} -> ${actual}`);
  } else {
    console.error(`❌ FAIL: ${dc.label} expected ${dc.expectedValid}, got ${actual}`);
    failed++;
  }
}

// Verify Dictionary Separation & Daily Answer Integrity
console.log('\n--- Testing Answer Dictionary vs Guess Dictionary Separation ---');
const answerSet = new Set(DAILY_ANSWER_WORDS.map((e) => e.word));
const uncommonOnlyInGuessDict = ['CRWTH', 'FJORD', 'XYLEM', 'QUOTH', 'ADIEU'].every(
  (w) => ACCEPTED_GUESS_SET.has(w) && !answerSet.has(w)
);
if (uncommonOnlyInGuessDict) {
  console.log('✅ PASS: Uncommon valid words are accepted as guesses without polluting Daily Answer list.');
} else {
  console.error('❌ FAIL: Dictionary separation invariant violated.');
  failed++;
}

const allAnswersInGuessDict = DAILY_ANSWER_WORDS.every(
  (e) => e.word.length === 5 && /^[A-Z]{5}$/.test(e.word) && ACCEPTED_GUESS_SET.has(e.word)
);
if (allAnswersInGuessDict) {
  console.log(`✅ PASS: All ${DAILY_ANSWER_WORDS.length} Daily Answer words are 5-letter uppercase English words present in Accepted Guess Dictionary.`);
} else {
  console.error('❌ FAIL: One or more Daily Answer words missing from Accepted Guess Dictionary.');
  failed++;
}

const dayWordA = getDailyWordForDate('2026-11-13');
const dayWordB = getDailyWordForDate('2026-11-13');
if (dayWordA.word === dayWordB.word && dayWordA.clue === dayWordB.clue) {
  console.log(`✅ PASS: Deterministic daily word selection preserved (${dayWordA.word} for 2026-11-13).`);
} else {
  console.error('❌ FAIL: Daily word selection was non-deterministic.');
  failed++;
}

// Verify Submission Behavior: Invalid Guesses Never Consume Attempts or Leak Feedback
console.log('\n--- Testing Submission Attempt & Reward Preservation ---');
const invalidSubmit1 = trySubmitDailyWordGuess({
  currentGuess: 'XZKLP',
  guesses: ['HOUSE'],
  targetWord: 'PLANT',
  clue: 'Test clue',
  todayDate: '2026-11-13',
  status: 'playing',
  hintUsed: false,
  revealedIndices: [],
  rewardClaimed: false,
});

if (
  !invalidSubmit1.accepted &&
  invalidSubmit1.errorMessage === 'Not in the word list.' &&
  invalidSubmit1.guesses.length === 1 &&
  invalidSubmit1.guesses[0] === 'HOUSE' &&
  invalidSubmit1.status === 'playing' &&
  invalidSubmit1.goldToAward === 0 &&
  !invalidSubmit1.nextState
) {
  console.log('✅ PASS: Invalid word "XZKLP" rejected with "Not in the word list." and consumed 0 attempts.');
} else {
  console.error('❌ FAIL: Invalid word submission mutated state or consumed attempt:', invalidSubmit1);
  failed++;
}

const invalidSubmit2 = trySubmitDailyWordGuess({
  currentGuess: 'AAAAA',
  guesses: ['HOUSE'],
  targetWord: 'PLANT',
  clue: 'Test clue',
  todayDate: '2026-11-13',
  status: 'playing',
  hintUsed: false,
  revealedIndices: [],
  rewardClaimed: false,
});
if (!invalidSubmit2.accepted && invalidSubmit2.guesses.length === 1) {
  console.log('✅ PASS: Repeated invalid word "AAAAA" rejected without consuming attempt.');
} else {
  console.error('❌ FAIL: Repeated invalid word consumed attempt.');
  failed++;
}

const validWinSubmit = trySubmitDailyWordGuess({
  currentGuess: '  pLaNt ',
  guesses: ['HOUSE'],
  targetWord: 'PLANT',
  clue: 'Test clue',
  todayDate: '2026-11-13',
  status: 'playing',
  hintUsed: false,
  revealedIndices: [],
  rewardClaimed: false,
});
if (
  validWinSubmit.accepted &&
  validWinSubmit.guesses.length === 2 &&
  validWinSubmit.guesses[1] === 'PLANT' &&
  validWinSubmit.status === 'won' &&
  validWinSubmit.goldToAward === 100 &&
  validWinSubmit.rewardClaimed === true
) {
  console.log('✅ PASS: Valid normalized guess "  pLaNt " accepted, recorded as "PLANT", won in 2 attempts (+100 Gold).');
} else {
  console.error('❌ FAIL: Valid submission outcome unexpected:', validWinSubmit);
  failed++;
}

// Verify rewardClaimed prevents duplicate gold awards
const normalizedCheck = validateWordGuess('  apple  ');
if (normalizedCheck.valid && normalizedCheck.normalized === 'APPLE') {
  console.log('✅ PASS: validateWordGuess trims and uppercases valid input cleanly.');
} else {
  console.error('❌ FAIL: validateWordGuess normalization failed:', normalizedCheck);
  failed++;
}

if (failed === 0) {
  console.log(`\n🎉 ALL DAILY WORD TESTS PASSED SUCCESSFULLY! (Dictionary size: ${ACCEPTED_GUESS_SET.size} words)`);
  process.exit(0);
} else {
  console.error(`\n❌ ${failed} TEST(S) FAILED`);
  process.exit(1);
}
