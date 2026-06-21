'use client';

import { useGame } from '@/lib/game/store';
import { CameraHack } from './minigames/CameraHack';
import { CodeBreak } from './minigames/CodeBreak';
import { Lockpick } from './minigames/Lockpick';
import { Stealth } from './minigames/Stealth';
import { ClueCollection } from './minigames/ClueCollection';

export function MinigameRouter() {
  const mg = useGame((s) => s.currentMinigame);

  if (!mg) return null;

  switch (mg.type) {
    case 'camera_hack':
      return <CameraHack />;
    case 'code_break':
      return <CodeBreak />;
    case 'lockpick':
      return <Lockpick />;
    case 'stealth':
      return <Stealth />;
    case 'clue_collection':
      return <ClueCollection />;
    default:
      return null;
  }
}
