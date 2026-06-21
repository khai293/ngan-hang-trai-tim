'use client';

// ===================== AUDIO MANAGER =====================
// Web Audio API based ambient music and SFX

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

let musicNodes: any[] = [];
let currentMusicType: string | null = null;

// Note frequencies
const NOTES: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
};

// Music patterns
const PATTERNS = {
  romantic: [
    ['C4', 'E4', 'G4', 'C5', 'G4', 'E4'],
    ['A3', 'C4', 'E4', 'A4', 'E4', 'C4'],
    ['F3', 'A3', 'C4', 'F4', 'C4', 'A3'],
    ['G3', 'B3', 'D4', 'G4', 'D4', 'B3'],
  ],
  mystery: [
    ['D3', null, 'A3', null, 'D4', null, 'A3', null],
    ['C3', null, 'G3', null, 'C4', null, 'G3', null],
    ['B2', null, 'F3', null, 'B3', null, 'F3', null],
    ['A2', null, 'E3', null, 'A3', null, 'E3', null],
  ],
  stealth: [
    ['E3', null, null, null, 'E3', null, null, null],
    [null, null, 'A3', null, null, null, 'A3', null],
  ],
  sad: [
    ['A3', 'C4', 'E4', 'C4'],
    ['G3', 'B3', 'D4', 'B3'],
    ['F3', 'A3', 'C4', 'A3'],
    ['E3', 'G3', 'B3', 'G3'],
  ],
  happy: [
    ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4', 'E4'],
    ['F3', 'A3', 'C4', 'F4', 'C4', 'A3', 'F3', 'A3'],
  ],
};

export function playMusic(type: 'romantic' | 'mystery' | 'stealth' | 'sad' | 'happy' | 'none') {
  if (type === 'none') {
    stopMusic();
    return;
  }
  if (currentMusicType === type) return;
  stopMusic();

  const ctx = getCtx();
  if (!ctx) return;

  currentMusicType = type;
  const pattern = PATTERNS[type] || PATTERNS.romantic;
  let step = 0;
  let bar = 0;

  const playBar = () => {
    if (currentMusicType !== type) return;
    const currentBar = pattern[bar % pattern.length];
    currentBar.forEach((note, i) => {
      if (!note) return;
      const freq = NOTES[note as string];
      if (!freq) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + i * 0.35;

      osc.type = type === 'mystery' || type === 'stealth' ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.08, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.35);
      musicNodes.push(osc);
    });

    bar++;
    setTimeout(playBar, 2100);
  };

  playBar();
}

export function stopMusic() {
  currentMusicType = null;
  musicNodes.forEach((n) => {
    try {
      n.stop();
    } catch {}
  });
  musicNodes = [];
}

// SFX
export function playSfx(type: 'click' | 'success' | 'fail' | 'step' | 'unlock' | 'beep' | 'heart') {
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;

  switch (type) {
    case 'click':
      osc.type = 'square';
      osc.frequency.value = 600;
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
      break;
    case 'beep':
      osc.type = 'square';
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
      break;
    case 'success':
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
      break;
    case 'fail':
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.3);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
      break;
    case 'step':
      osc.type = 'sine';
      osc.frequency.value = 100 + Math.random() * 50;
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
      break;
    case 'unlock':
      // Two-tone unlock
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(880, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
      break;
    case 'heart':
      // Heartbeat thump
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
      break;
  }

  osc.connect(gain);
  gain.connect(ctx.destination);
}

// Resume audio context on user interaction (browser policy)
export function initAudio() {
  const ctx = getCtx();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume();
  }
}
