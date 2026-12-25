/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Production Web Audio API Music, Ambient, and Sound Effects Engine for Little Steps
// Synthesizes original, cozy, gentle town and café soundtracks with seamless crossfades,
// independent SFX/Music/Ambient volume control, and mobile WebView auto-play compliance.

export type MusicTrack = 'town' | 'cafe' | 'none';

interface AudioPreferences {
  musicVolume: number;
  sfxVolume: number;
  musicEnabled: boolean;
  soundEnabled: boolean;
  ambientEnabled: boolean;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicMasterGain: GainNode | null = null;
  private sfxMasterGain: GainNode | null = null;
  private ambientMasterGain: GainNode | null = null;

  private currentTrack: MusicTrack = 'none';
  private targetTrack: MusicTrack = 'none';
  private activeMusicTimer: number | null = null;
  private activeAmbientTimer: number | null = null;
  private isMusicPlaying: boolean = false;
  private isAmbientPlaying: boolean = false;

  // Active track gain nodes for crossfading
  private townMusicGain: GainNode | null = null;
  private cafeMusicGain: GainNode | null = null;

  private prefs: AudioPreferences = {
    musicVolume: 0.35,
    sfxVolume: 0.6,
    musicEnabled: true,
    soundEnabled: true,
    ambientEnabled: true,
  };

  private isUnlocked: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlockAudio = () => {
        this.unlockContext();
        window.removeEventListener('pointerdown', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
      };
      window.addEventListener('pointerdown', unlockAudio, { passive: true });
      window.addEventListener('keydown', unlockAudio, { passive: true });
      window.addEventListener('touchstart', unlockAudio, { passive: true });
    }
  }

  private initContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return null;

      try {
        this.ctx = new AudioCtxClass();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        // Music master bus
        this.musicMasterGain = this.ctx.createGain();
        const musicEffective = this.prefs.musicEnabled ? this.prefs.musicVolume : 0;
        this.musicMasterGain.gain.setValueAtTime(musicEffective, this.ctx.currentTime);
        this.musicMasterGain.connect(this.masterGain);

        // SFX master bus
        this.sfxMasterGain = this.ctx.createGain();
        const sfxEffective = this.prefs.soundEnabled ? this.prefs.sfxVolume : 0;
        this.sfxMasterGain.gain.setValueAtTime(sfxEffective, this.ctx.currentTime);
        this.sfxMasterGain.connect(this.masterGain);

        // Ambient master bus
        this.ambientMasterGain = this.ctx.createGain();
        const ambEffective = this.prefs.ambientEnabled && this.prefs.soundEnabled ? this.prefs.sfxVolume * 0.4 : 0;
        this.ambientMasterGain.gain.setValueAtTime(ambEffective, this.ctx.currentTime);
        this.ambientMasterGain.connect(this.masterGain);

        // Track buses for cross-fading
        this.townMusicGain = this.ctx.createGain();
        this.townMusicGain.gain.setValueAtTime(0, this.ctx.currentTime);
        this.townMusicGain.connect(this.musicMasterGain);

        this.cafeMusicGain = this.ctx.createGain();
        this.cafeMusicGain.gain.setValueAtTime(0, this.ctx.currentTime);
        this.cafeMusicGain.connect(this.musicMasterGain);
      } catch (e) {
        console.warn('AudioContext creation deferred:', e);
        return null;
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public unlockContext() {
    const ctx = this.initContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        this.isUnlocked = true;
        if (this.targetTrack !== 'none' && !this.isMusicPlaying) {
          this.playTrack(this.targetTrack);
        }
        if (this.prefs.ambientEnabled && !this.isAmbientPlaying) {
          this.startAmbient();
        }
      }).catch(() => {});
    } else if (ctx) {
      this.isUnlocked = true;
      if (this.targetTrack !== 'none' && !this.isMusicPlaying) {
        this.playTrack(this.targetTrack);
      }
      if (this.prefs.ambientEnabled && !this.isAmbientPlaying) {
        this.startAmbient();
      }
    }
  }

  public setPreferences(newPrefs: Partial<AudioPreferences>) {
    this.prefs = { ...this.prefs, ...newPrefs };
    const ctx = this.initContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (this.musicMasterGain) {
      const targetMusicGain = this.prefs.musicEnabled ? this.prefs.musicVolume : 0;
      this.musicMasterGain.gain.cancelScheduledValues(now);
      this.musicMasterGain.gain.linearRampToValueAtTime(targetMusicGain, now + 0.15);
    }

    if (this.sfxMasterGain) {
      const targetSfxGain = this.prefs.soundEnabled ? this.prefs.sfxVolume : 0;
      this.sfxMasterGain.gain.cancelScheduledValues(now);
      this.sfxMasterGain.gain.linearRampToValueAtTime(targetSfxGain, now + 0.15);
    }

    if (this.ambientMasterGain) {
      const targetAmbGain = this.prefs.ambientEnabled && this.prefs.soundEnabled ? this.prefs.sfxVolume * 0.4 : 0;
      this.ambientMasterGain.gain.cancelScheduledValues(now);
      this.ambientMasterGain.gain.linearRampToValueAtTime(targetAmbGain, now + 0.15);
    }
  }

  public getPreferences(): AudioPreferences {
    return { ...this.prefs };
  }

  // -------------------------------------------------------------
  // Background Music Manager with Smooth Crossfade
  // -------------------------------------------------------------
  public setTrack(track: MusicTrack) {
    if (this.currentTrack === track && this.isMusicPlaying) {
      return; // Already playing desired track
    }

    this.targetTrack = track;
    const ctx = this.initContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      return; // Will start automatically on user interaction
    }

    this.playTrack(track);
  }

  private playTrack(track: MusicTrack) {
    const ctx = this.initContext();
    if (!ctx || !this.townMusicGain || !this.cafeMusicGain) return;
    const now = ctx.currentTime;
    const fadeDuration = 1.4;

    if (track === 'town') {
      // Fade out cafe, fade in town
      this.cafeMusicGain.gain.cancelScheduledValues(now);
      this.cafeMusicGain.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);

      this.townMusicGain.gain.cancelScheduledValues(now);
      this.townMusicGain.gain.linearRampToValueAtTime(1.0, now + fadeDuration);

      this.currentTrack = 'town';
      if (!this.isMusicPlaying) {
        this.startTownLoop();
        this.isMusicPlaying = true;
      }
    } else if (track === 'cafe') {
      // Fade out town, fade in cafe
      this.townMusicGain.gain.cancelScheduledValues(now);
      this.townMusicGain.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);

      this.cafeMusicGain.gain.cancelScheduledValues(now);
      this.cafeMusicGain.gain.linearRampToValueAtTime(1.0, now + fadeDuration);

      this.currentTrack = 'cafe';
      if (!this.isMusicPlaying) {
        this.startCafeLoop();
        this.isMusicPlaying = true;
      }
    } else {
      this.townMusicGain.gain.cancelScheduledValues(now);
      this.townMusicGain.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);
      this.cafeMusicGain.gain.cancelScheduledValues(now);
      this.cafeMusicGain.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);
      this.currentTrack = 'none';
    }
  }

  // -------------------------------------------------------------
  // Track 1: Town Music - "Gentle Meadow Walk"
  // Soft piano / warm electric keyboard, gentle pads, subtle acoustic guitar plucks
  // Key: F Major / D minor (Peaceful, slow, pastoral pacing ~56 BPM)
  // -------------------------------------------------------------
  private startTownLoop() {
    const ctx = this.initContext();
    if (!ctx || !this.townMusicGain) return;

    // Frequencies: F3 (174.61), A3 (220.0), C4 (261.63), E4 (329.63), G4 (392.0), A4 (440.0), C5 (523.25), D5 (587.33)
    const chords = [
      { name: 'Fmaj9', root: 174.61, pad: [261.63, 329.63, 392.0], lead: [440.0, 523.25, 392.0, 329.63] },
      { name: 'Am7', root: 110.0, pad: [220.0, 261.63, 329.63], lead: [392.0, 329.63, 261.63, 220.0] },
      { name: 'Bbmaj7', root: 116.54, pad: [233.08, 293.66, 349.23], lead: [349.23, 392.0, 440.0, 523.25] },
      { name: 'C9sus', root: 130.81, pad: [261.63, 349.23, 392.0], lead: [587.33, 523.25, 440.0, 349.23] },
      { name: 'Dm7', root: 146.83, pad: [220.0, 261.63, 349.23], lead: [440.0, 392.0, 349.23, 293.66] },
      { name: 'Gm9', root: 98.0, pad: [220.0, 293.66, 349.23], lead: [392.0, 440.0, 349.23, 293.66] },
      { name: 'Csus4', root: 130.81, pad: [261.63, 349.23, 392.0], lead: [523.25, 392.0, 349.23, 261.63] },
      { name: 'Fadd9', root: 174.61, pad: [261.63, 329.63, 392.0], lead: [440.0, 523.25, 659.25, 523.25] },
    ];

    let chordStep = 0;
    const stepDuration = 3.6; // 3.6 seconds per chord phrase (~56 BPM)

    const scheduleStep = () => {
      if (this.currentTrack !== 'town' && (this.townMusicGain?.gain.value ?? 0) <= 0.001) {
        // Town is silent, can sleep scheduler
        this.activeMusicTimer = window.setTimeout(scheduleStep, 1000);
        return;
      }

      if (!this.ctx || !this.townMusicGain) return;
      const now = this.ctx.currentTime;
      const ch = chords[chordStep % chords.length];
      chordStep++;

      // 1. Soft Warm Pad (Filter + Triangle)
      ch.pad.forEach((freq, idx) => {
        try {
          const osc = this.ctx!.createOscillator();
          const filter = this.ctx!.createBiquadFilter();
          const gain = this.ctx!.createGain();

          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(550, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.045, now + 0.9);
          gain.gain.linearRampToValueAtTime(0.035, now + stepDuration * 0.75);
          gain.gain.linearRampToValueAtTime(0.001, now + stepDuration);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.townMusicGain!);

          osc.start(now);
          osc.stop(now + stepDuration + 0.1);
        } catch {}
      });

      // 2. Warm Bass Pluck on Root
      try {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(ch.root, now);

        bassGain.gain.setValueAtTime(0.07, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + stepDuration * 0.7);

        bassOsc.connect(bassGain);
        bassGain.connect(this.townMusicGain);

        bassOsc.start(now);
        bassOsc.stop(now + stepDuration * 0.75);
      } catch {}

      // 3. Gentle Melodic Piano Notes (2 to 3 notes spaced musically across the measure)
      ch.lead.forEach((leadFreq, i) => {
        const noteStart = now + i * (stepDuration / 4.2) + (i === 0 ? 0.2 : 0.05);
        try {
          const pOsc = this.ctx!.createOscillator();
          const pGain = this.ctx!.createGain();
          const pFilter = this.ctx!.createBiquadFilter();

          pOsc.type = 'triangle';
          pOsc.frequency.setValueAtTime(leadFreq, noteStart);

          pFilter.type = 'lowpass';
          pFilter.frequency.setValueAtTime(1100, noteStart);
          pFilter.frequency.exponentialRampToValueAtTime(450, noteStart + 0.8);

          pGain.gain.setValueAtTime(0.001, noteStart);
          pGain.gain.linearRampToValueAtTime(0.055, noteStart + 0.04);
          pGain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.95);

          pOsc.connect(pFilter);
          pFilter.connect(pGain);
          pGain.connect(this.townMusicGain!);

          pOsc.start(noteStart);
          pOsc.stop(noteStart + 1.0);
        } catch {}
      });

      this.activeMusicTimer = window.setTimeout(scheduleStep, stepDuration * 1000 - 50);
    };

    scheduleStep();
  }

  // -------------------------------------------------------------
  // Track 2: Café Music - "Warm Cinnamon Lounge"
  // Intimate jazz-inspired electric piano chords, walking bass, mellow rhythm
  // Key: Eb Major / C minor (Warm, cozy, slightly swinging ~64 BPM)
  // -------------------------------------------------------------
  private startCafeLoop() {
    const ctx = this.initContext();
    if (!ctx || !this.cafeMusicGain) return;

    // Jazz voicings: Ebmaj7, Fm9, Gm7, C7alt, Fm7, Bb13, Ebmaj9, Abmaj7
    const cafeChords = [
      { root: 155.56, notes: [311.13, 392.0, 466.16, 587.33], melody: [587.33, 466.16, 392.0] }, // Ebmaj9
      { root: 174.61, notes: [261.63, 311.13, 392.0, 523.25], melody: [523.25, 392.0, 349.23] }, // Fm9
      { root: 196.0, notes: [293.66, 349.23, 440.0, 523.25], melody: [440.0, 523.25, 587.33] }, // Gm7
      { root: 130.81, notes: [261.63, 329.63, 415.3, 493.88], melody: [493.88, 415.3, 329.63] }, // C7alt
      { root: 174.61, notes: [261.63, 349.23, 415.3, 523.25], melody: [415.3, 349.23, 293.66] }, // Fm7
      { root: 116.54, notes: [233.08, 329.63, 392.0, 493.88], melody: [493.88, 440.0, 392.0] }, // Bb13
      { root: 155.56, notes: [311.13, 392.0, 466.16, 622.25], melody: [622.25, 587.33, 466.16] }, // Ebmaj7
      { root: 207.65, notes: [261.63, 311.13, 415.3, 523.25], melody: [415.3, 466.16, 523.25] }, // Abmaj7
    ];

    let cafeStep = 0;
    const stepDuration = 3.2; // ~64 BPM swing phrasing

    const scheduleCafeStep = () => {
      if (this.currentTrack !== 'cafe' && (this.cafeMusicGain?.gain.value ?? 0) <= 0.001) {
        this.activeMusicTimer = window.setTimeout(scheduleCafeStep, 1000);
        return;
      }

      if (!this.ctx || !this.cafeMusicGain) return;
      const now = this.ctx.currentTime;
      const ch = cafeChords[cafeStep % cafeChords.length];
      cafeStep++;

      // 1. Warm Electric Piano (Dual sine + soft bell overtone)
      ch.notes.forEach((freq) => {
        try {
          const osc1 = this.ctx!.createOscillator();
          const osc2 = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();
          const filter = this.ctx!.createBiquadFilter();

          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(freq, now);

          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(freq * 2, now); // soft 2nd harmonic sparkle

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(800, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.04, now + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + stepDuration * 0.85);

          osc1.connect(filter);
          osc2.connect(filter);
          filter.connect(gain);
          gain.connect(this.cafeMusicGain!);

          osc1.start(now);
          osc1.stop(now + stepDuration * 0.9);
          osc2.start(now);
          osc2.stop(now + stepDuration * 0.9);
        } catch {}
      });

      // 2. Light Acoustic Walking Bass (smooth, warm woody tone)
      try {
        const bassOsc = this.ctx.createOscillator();
        const bassFilter = this.ctx.createBiquadFilter();
        const bassGain = this.ctx.createGain();

        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(ch.root, now);

        bassFilter.type = 'lowpass';
        bassFilter.frequency.setValueAtTime(320, now);

        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.linearRampToValueAtTime(0.08, now + 0.05);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + stepDuration * 0.65);

        bassOsc.connect(bassFilter);
        bassFilter.connect(bassGain);
        bassGain.connect(this.cafeMusicGain);

        bassOsc.start(now);
        bassOsc.stop(now + stepDuration * 0.7);
      } catch {}

      // 3. Subtle Brushed Hi-Hat Shimmer on the swing upbeat (very quiet)
      const swingTime = now + stepDuration * 0.5;
      try {
        const bufferSize = this.ctx.sampleRate * 0.05;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = this.ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(6500, swingTime);
        filter.Q.setValueAtTime(2.0, swingTime);

        const brushGain = this.ctx.createGain();
        brushGain.gain.setValueAtTime(0.012, swingTime);
        brushGain.gain.exponentialRampToValueAtTime(0.0001, swingTime + 0.05);

        whiteNoise.connect(filter);
        filter.connect(brushGain);
        brushGain.connect(this.cafeMusicGain);

        whiteNoise.start(swingTime);
        whiteNoise.stop(swingTime + 0.06);
      } catch {}

      // 4. Mellow Flute / Vibraphone Melody
      ch.melody.forEach((melFreq, idx) => {
        const noteStart = now + idx * 0.85 + 0.3;
        try {
          const mOsc = this.ctx!.createOscillator();
          const mGain = this.ctx!.createGain();

          mOsc.type = 'sine';
          mOsc.frequency.setValueAtTime(melFreq, noteStart);

          mGain.gain.setValueAtTime(0.001, noteStart);
          mGain.gain.linearRampToValueAtTime(0.038, noteStart + 0.08);
          mGain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.75);

          mOsc.connect(mGain);
          mGain.connect(this.cafeMusicGain!);

          mOsc.start(noteStart);
          mOsc.stop(noteStart + 0.8);
        } catch {}
      });

      this.activeMusicTimer = window.setTimeout(scheduleCafeStep, stepDuration * 1000 - 50);
    };

    scheduleCafeStep();
  }

  // -------------------------------------------------------------
  // Part 5: Town Atmosphere & Environmental Sounds
  // Subtle breeze, occasional gentle birdsong, water trickle
  // -------------------------------------------------------------
  private startAmbient() {
    this.isAmbientPlaying = true;
    const scheduleAmbientEvent = () => {
      if (!this.prefs.ambientEnabled || !this.prefs.soundEnabled) {
        this.activeAmbientTimer = window.setTimeout(scheduleAmbientEvent, 5000);
        return;
      }
      const ctx = this.initContext();
      if (!ctx || !this.ambientMasterGain) {
        this.activeAmbientTimer = window.setTimeout(scheduleAmbientEvent, 5000);
        return;
      }

      const now = ctx.currentTime;
      // Only play outdoor ambient if player is in town
      if (this.currentTrack === 'town') {
        const roll = Math.random();
        if (roll < 0.6) {
          // Gentle birdsong: two soft, high melodious warbles
          this.playBirdsong(now);
        } else {
          // Soft breeze whisper
          this.playBreeze(now);
        }
      }

      // Next ambient event in 10-22 seconds
      const nextDelay = 10000 + Math.random() * 12000;
      this.activeAmbientTimer = window.setTimeout(scheduleAmbientEvent, nextDelay);
    };

    scheduleAmbientEvent();
  }

  private playBirdsong(now: number) {
    if (!this.ctx || !this.ambientMasterGain) return;
    try {
      const birdFrequencies = [
        [2093.0, 2637.0], // C7 -> E7
        [2349.3, 2793.8], // D7 -> F7
        [2637.0, 3135.9], // E7 -> G7
      ];
      const pair = birdFrequencies[Math.floor(Math.random() * birdFrequencies.length)];

      pair.forEach((freq, idx) => {
        const noteStart = now + idx * 0.12;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.15, noteStart + 0.08);

        gain.gain.setValueAtTime(0.001, noteStart);
        gain.gain.linearRampToValueAtTime(0.02, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.18);

        osc.connect(gain);
        gain.connect(this.ambientMasterGain!);

        osc.start(noteStart);
        osc.stop(noteStart + 0.2);
      });
    } catch {}
  }

  private playBreeze(now: number) {
    if (!this.ctx || !this.ambientMasterGain) return;
    try {
      const bufferSize = this.ctx.sampleRate * 2.0; // 2 sec breeze
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02; // pink noise approximation
        lastOut = output[i];
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);
      filter.frequency.linearRampToValueAtTime(550, now + 1.0);
      filter.frequency.linearRampToValueAtTime(300, now + 2.0);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 0.9);
      gain.gain.linearRampToValueAtTime(0.0001, now + 2.0);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientMasterGain);

      whiteNoise.start(now);
      whiteNoise.stop(now + 2.1);
    } catch {}
  }

  // -------------------------------------------------------------
  // Sound Effects Bus Dispatcher
  // -------------------------------------------------------------
  public getSfxDestination(): AudioNode | null {
    this.initContext();
    return this.sfxMasterGain;
  }

  public getContext(): AudioContext | null {
    return this.initContext();
  }
}

// Global Singleton Engine
export const audioEngine = new SoundEngine();

// -------------------------------------------------------------
// Public Background Music Controls
// -------------------------------------------------------------
export function setMusicTrack(track: MusicTrack) {
  audioEngine.setTrack(track);
}

export function updateAudioSettings(prefs: Partial<AudioPreferences>) {
  audioEngine.setPreferences(prefs);
}

export function getAudioSettings(): AudioPreferences {
  return audioEngine.getPreferences();
}

// -------------------------------------------------------------
// Sound Effects (Exported for Game Systems)
// -------------------------------------------------------------
export function playCoinSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.setValueAtTime(880, now + 0.08); // A5

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.3);
  } catch {}
}

export function playQuestCompleteSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);

      gain.gain.setValueAtTime(0.1, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.35);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.36);
    });
  } catch {}
}

export function playPlaceSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.11);
  } catch {}
}

export function playPurchaseSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    osc1.frequency.setValueAtTime(659.25, now); // E5
    osc1.frequency.setValueAtTime(987.77, now + 0.08); // B5

    osc2.frequency.setValueAtTime(1318.51, now + 0.08); // E6

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(dest);

    osc1.start(now);
    osc1.stop(now + 0.36);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.36);
  } catch {}
}

export function playMilestoneSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;

    const chords = [440, 554.37, 659.25, 880]; // A major fanfares
    const now = ctx.currentTime;

    chords.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.14, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.45);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.5);
    });
  } catch {}
}

export function playPetSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;
    const now = ctx.currentTime;

    const notes = [659.25, 783.99, 880, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      gain.gain.setValueAtTime(0.09, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.2);
    });
  } catch {}
}

export function playCareSound(action: string, enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;
    const now = ctx.currentTime;

    if (action === 'feed' || action === 'water') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.12);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (action === 'play') {
      [587.33, 739.99, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.08, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.18);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.2);
      });
    } else {
      [783.99, 987.77, 1174.66].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.07, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.24);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.26);
      });
    }
  } catch {}
}

export function playNpcTalkSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = audioEngine.getContext();
    const dest = audioEngine.getSfxDestination();
    if (!ctx || !dest) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(554.37, now + 0.07);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch {}
}
