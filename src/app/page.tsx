'use client';

import { useEffect, useState } from 'react';
import { useGame } from '@/lib/game/store';
import { TitleScreen } from '@/components/game/TitleScreen';
import { IntroScreen } from '@/components/game/IntroScreen';
import { MapView } from '@/components/game/MapView';
import { ExploreView } from '@/components/game/ExploreView';
import { DialogueView } from '@/components/game/DialogueView';
import { MinigameRouter } from '@/components/game/MinigameRouter';
import { EndingScreen } from '@/components/game/EndingScreen';
import { initAudio, playMusic } from '@/lib/game/audio';

export default function Home() {
  const scene = useGame((s) => s.scene);
  const endingType = useGame((s) => s.endingType);
  const [mounted, setMounted] = useState(false);

  // Wait for client-side mount + persist rehydration to avoid hydration mismatch
  useEffect(() => {
    // Manually rehydrate after mount, then mark as mounted via setTimeout to defer the state update
    useGame.persist.rehydrate();
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, []);

  // Init audio on first user interaction
  useEffect(() => {
    if (!mounted) return;
    const handler = () => {
      initAudio();
      window.removeEventListener('click', handler);
      window.removeEventListener('keydown', handler);
    };
    window.addEventListener('click', handler);
    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('click', handler);
      window.removeEventListener('keydown', handler);
    };
  }, [mounted]);

  // Restart music when entering ending screen
  useEffect(() => {
    if (!mounted) return;
    if (scene === 'ending') {
      if (endingType === 'true') playMusic('happy');
      else if (endingType === 'bad') playMusic('sad');
      else if (endingType === 'comedy') playMusic('happy');
      else playMusic('romantic');
    }
  }, [scene, endingType, mounted]);

  // Render loading state until mounted (avoids hydration mismatch)
  if (!mounted) {
    return (
      <div
        className="w-full min-h-screen flex items-center justify-center"
        style={{ background: '#0a0a1e' }}
      >
        <div className="text-white/60 text-sm animate-pulse">Đang tải...</div>
      </div>
    );
  }

  // Render based on scene
  if (scene === 'title') return <TitleScreen />;
  if (scene === 'intro') return <IntroScreen />;
  if (scene === 'map') return <MapView />;
  if (scene === 'explore') return <ExploreView />;
  if (scene === 'dialogue') return <DialogueView />;
  if (scene === 'minigame') return <MinigameRouter />;
  if (scene === 'ending') return <EndingScreen />;

  // Fallback
  return <TitleScreen />;
}
