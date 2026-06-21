'use client';

import { useEffect, useState, useRef } from 'react';
import { useGame } from '@/lib/game/store';
import { getLocation, NPCS_BY_LOCATION } from '@/lib/game/locations';
import { playSfx, playMusic } from '@/lib/game/audio';
import { PhoneUI } from './PhoneUI';
import { HUD } from './HUD';

export function ExploreView() {
  const locationId = useGame((s) => s.currentLocation);
  const location = getLocation(locationId);
  const flags = useGame((s) => s.flags);
  const chapter = useGame((s) => s.chapter);
  const setScene = useGame((s) => s.setScene);
  const startDialogue = useGame((s) => s.startDialogue);
  const playerPos = useGame((s) => s.playerPos);
  const setPlayerPos = useGame((s) => s.setPlayerPos);
  const setSceneAction = useGame((s) => s.setScene);
  const addPhoto = useGame((s) => s.addPhoto);
  const unlockMemory = useGame((s) => s.unlockMemory);
  const setFlag = useGame((s) => s.setFlag);

  const [pos, setPos] = useState({ x: playerPos.x, y: playerPos.y });
  const [facing, setFacing] = useState<'down' | 'up' | 'left' | 'right'>('down');
  const [moving, setMoving] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [interactTarget, setInteractTarget] = useState<string | null>(null);
  const [showPhotoPrompt, setShowPhotoPrompt] = useState(false);

  const keysRef = useRef<Set<string>>(new Set());
  const moveLoopRef = useRef<any>(null);
  const interactTargetRef = useRef<string | null>(null);

  const npcs = NPCS_BY_LOCATION[locationId] || [];

  const handleInteract = (npcId?: string) => {
    const targetId = npcId || interactTargetRef.current;
    if (!targetId) return;
    const npc = npcs.find((n) => n.id === targetId);
    if (!npc) return;

    playSfx('click');

    // Special: meeting Yuki first time triggers story progression
    if (npc.id === 'yuki_first' && !flags['met_yuki']) {
      startDialogue('meet_yuki');
      return;
    }

    // Bank lobby - first time trigger entry
    if (npc.id === 'guard_basement' && !flags['in_basement']) {
      startDialogue('stealth_intro');
      return;
    }

    if (npc.id === 'archive_clue' && !flags['archive_clue_seen']) {
      setFlag('archive_clue_seen', true);
      startDialogue('archive_clue');
      return;
    }

    if (npc.id === 'vault_door' && !flags['vault_opened']) {
      startDialogue('vault_final');
      return;
    }

    // Default: trigger dialogue
    startDialogue(npc.dialogueId);
  };

  // Keep ref in sync
  useEffect(() => {
    interactTargetRef.current = interactTarget;
  }, [interactTarget]);

  // Keyboard movement
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.key.toLowerCase());
      if (e.key.toLowerCase() === 'e' || e.key === 'Enter') {
        if (interactTargetRef.current) {
          handleInteract(interactTargetRef.current);
        }
      }
      if (e.key.toLowerCase() === 'p') {
        setShowPhone((p) => !p);
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [npcs, flags]);

  // Movement loop
  useEffect(() => {
    moveLoopRef.current = setInterval(() => {
      const keys = keysRef.current;
      let dx = 0;
      let dy = 0;
      const speed = 0.8;

      if (keys.has('arrowup') || keys.has('w')) {
        dy -= speed;
        setFacing('up');
      }
      if (keys.has('arrowdown') || keys.has('s')) {
        dy += speed;
        setFacing('down');
      }
      if (keys.has('arrowleft') || keys.has('a')) {
        dx -= speed;
        setFacing('left');
      }
      if (keys.has('arrowright') || keys.has('d')) {
        dx += speed;
        setFacing('right');
      }

      if (dx !== 0 || dy !== 0) {
        setMoving(true);
        setPos((prev) => {
          const newX = Math.max(5, Math.min(95, prev.x + dx));
          const newY = Math.max(20, Math.min(90, prev.y + dy));
          setPlayerPos(newX, newY);

          // Check NPC proximity
          let closest: string | null = null;
          let closestDist = 15;
          for (const npc of npcs) {
            const dist = Math.hypot(npc.x - newX, npc.y - newY);
            if (dist < closestDist) {
              closest = npc.id;
              closestDist = dist;
            }
          }
          setInteractTarget(closest);

          return { x: newX, y: newY };
        });

        if (Math.random() < 0.05) playSfx('step');
      } else {
        setMoving(false);
      }
    }, 50);

    return () => {
      if (moveLoopRef.current) clearInterval(moveLoopRef.current);
    };
  }, [npcs, setPlayerPos]);

  const handleTakePhoto = () => {
    if (flags[`photo_${locationId}`]) {
      playSfx('fail');
      return;
    }
    playSfx('success');
    setFlag(`photo_${locationId}`, true);
    addPhoto({
      id: `photo_${locationId}`,
      location: locationId,
      caption: `Ảnh chụp tại ${location?.name}`,
    });
    setShowPhotoPrompt(true);
    setTimeout(() => setShowPhotoPrompt(false), 2000);
  };

  // Unlock memories based on conditions
  useEffect(() => {
    if (locationId === 'park' && !flags['mem_park']) {
      setFlag('mem_park', true);
      unlockMemory('childhood');
    }
    if (locationId === 'hana_apt' && !flags['mem_mother']) {
      setFlag('mem_mother', true);
      unlockMemory('mother');
    }
    if (chapter >= 1 && !flags['mem_first_article']) {
      setFlag('mem_first_article', true);
      unlockMemory('first_article');
    }
  }, [locationId, chapter]);

  if (!location) return null;

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: location.bg }}
    >
      <HUD onOpenPhone={() => setShowPhone(true)} />

      {/* Top-down scene background */}
      <div className="absolute inset-0">
        <SceneBackground locationId={locationId} accent={location.accent} />
      </div>

      {/* NPCs */}
      {npcs.map((npc) => {
        const dist = Math.hypot(npc.x - pos.x, npc.y - pos.y);
        const isNear = dist < 15;
        return (
          <button
            key={npc.id}
            onClick={() => handleInteract(npc.id)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all cursor-pointer"
            style={{ left: `${npc.x}%`, top: `${npc.y}%`, background: 'transparent', border: 'none', padding: 0 }}
          >
            <div
              className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-2xl transition-all ${
                isNear ? 'scale-110' : 'scale-100'
              }`}
              style={{
                background: npc.color,
                boxShadow: isNear
                  ? `0 0 20px ${npc.color}, 0 0 40px ${npc.color}80`
                  : '0 4px 12px rgba(0,0,0,0.4)',
                border: '3px solid rgba(255,255,255,0.4)',
              }}
            >
              {npc.emoji}
              {/* Speech bubble if near */}
              {isNear && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-white text-black text-xs font-medium whitespace-nowrap animate-[fadeInUp_0.2s_ease-out]">
                  {npc.name}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                </div>
              )}
            </div>
          </button>
        );
      })}

      {/* Player character (Hana) */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-none"
        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      >
        <PlayerSprite facing={facing} moving={moving} />
        {/* Interact prompt */}
        {interactTarget && (
          <div className="absolute -top-14 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-pink-500 text-white text-xs font-bold whitespace-nowrap animate-[fadeInUp_0.2s_ease-out] shadow-lg">
            <kbd className="px-1.5 py-0.5 bg-white/20 rounded mr-1">E</kbd>
            Tương tác
          </div>
        )}
      </div>

      {/* Location name display */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <div
          className="px-4 py-1.5 rounded-lg backdrop-blur-sm"
          style={{ background: 'rgba(0,0,0,0.6)' }}
        >
          <div className="text-white font-bold text-sm md:text-base">{location.name}</div>
        </div>
      </div>

      {/* Photo button */}
      <button
        onClick={handleTakePhoto}
        className="fixed bottom-4 right-4 z-40 w-14 h-14 rounded-full bg-black/70 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center hover:bg-black/90 transition-all shadow-lg"
        title="Chụp ảnh (P)"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
          <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
        </svg>
      </button>

      {/* Controls hint */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-lg bg-black/70 backdrop-blur-sm text-white/70 text-xs flex items-center gap-3">
        <span><kbd className="px-1.5 py-0.5 bg-white/20 rounded">WASD</kbd> Di chuyển</span>
        <span><kbd className="px-1.5 py-0.5 bg-white/20 rounded">E</kbd> Tương tác</span>
        <span><kbd className="px-1.5 py-0.5 bg-white/20 rounded">P</kbd> Điện thoại</span>
        <button
          onClick={() => {
            playSfx('click');
            setScene('map');
          }}
          className="ml-2 px-2 py-0.5 bg-pink-500/30 rounded text-white"
        >
          🗺️ Bản đồ
        </button>
      </div>

      {/* Photo notification */}
      {showPhotoPrompt && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg bg-green-500 text-white font-semibold shadow-lg animate-[fadeInUp_0.3s_ease-out]">
          📷 Đã thêm ảnh vào điện thoại!
        </div>
      )}

      {/* Phone overlay */}
      {showPhone && <PhoneUI onClose={() => setShowPhone(false)} />}

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate(-50%, -10px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </div>
  );
}

// ===================== PLAYER SPRITE =====================
// Top-down character sprite with directional facing

function PlayerSprite({
  facing,
  moving,
}: {
  facing: 'down' | 'up' | 'left' | 'right';
  moving: boolean;
}) {
  return (
    <div
      className="relative"
      style={{
        width: '40px',
        height: '60px',
        animation: moving ? 'walk 0.4s ease-in-out infinite' : undefined,
      }}
    >
      <svg viewBox="0 0 40 60" className="w-full h-full" style={{ filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.4))' }}>
        {/* Hair back */}
        <ellipse cx="20" cy="20" rx="14" ry="13" fill="#d81b60" />
        {/* Body */}
        <path d="M 8 35 Q 8 30 14 28 L 26 28 Q 32 30 32 35 L 34 55 L 6 55 Z" fill="#7e57c2" />
        {/* Arms */}
        <rect x="5" y="32" width="5" height="14" fill="#7e57c2" rx="2" />
        <rect x="30" y="32" width="5" height="14" fill="#7e57c2" rx="2" />
        {/* Skin (arms) */}
        <rect x="5" y="42" width="5" height="6" fill="#ffe4d6" rx="2" />
        <rect x="30" y="42" width="5" height="6" fill="#ffe4d6" rx="2" />
        {/* Hair side */}
        <path d="M 6 18 Q 6 30 10 35 L 12 32 Q 9 25 9 18 Z" fill="#d81b60" />
        <path d="M 34 18 Q 34 30 30 35 L 28 32 Q 31 25 31 18 Z" fill="#d81b60" />
        {/* Head */}
        <ellipse cx="20" cy="22" rx="11" ry="12" fill="#ffe4d6" />
        {/* Hair front */}
        <path d="M 8 16 Q 8 8 20 7 Q 32 8 32 16 L 31 20 Q 26 16 22 18 L 20 20 L 18 18 Q 14 16 9 20 Z" fill="#d81b60" />
        {/* Star hair clip */}
        <path d="M 12 13 L 13 15 L 15 15 L 13.5 16.5 L 14 18.5 L 12 17.5 L 10 18.5 L 10.5 16.5 L 9 15 L 11 15 Z" fill="#ffd54f" />

        {/* Face based on facing direction */}
        {facing === 'down' && (
          <>
            <circle cx="16" cy="22" r="1.5" fill="#3e2723" />
            <circle cx="24" cy="22" r="1.5" fill="#3e2723" />
            <path d="M 18 26 Q 20 28 22 26" stroke="#c2185b" strokeWidth="1" fill="none" />
          </>
        )}
        {facing === 'up' && (
          <path d="M 14 18 Q 20 15 26 18" stroke="#d81b60" strokeWidth="2" fill="none" />
        )}
        {facing === 'left' && (
          <>
            <circle cx="14" cy="22" r="1.5" fill="#3e2723" />
            <path d="M 14 26 Q 16 27 18 26" stroke="#c2185b" strokeWidth="1" fill="none" />
          </>
        )}
        {facing === 'right' && (
          <>
            <circle cx="26" cy="22" r="1.5" fill="#3e2723" />
            <path d="M 22 26 Q 24 27 26 26" stroke="#c2185b" strokeWidth="1" fill="none" />
          </>
        )}
      </svg>
      <style jsx global>{`
        @keyframes walk {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-2px);
          }
        }
      `}</style>
    </div>
  );
}

// ===================== SCENE BACKGROUND =====================
// Stylized top-down scene for each location

function SceneBackground({
  locationId,
  accent,
}: {
  locationId: string;
  accent: string;
}) {
  if (locationId === 'city_center') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          }}
        />
        {/* Street */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gray-800/60" />
        <div className="absolute bottom-1/2 left-0 right-0 h-1 bg-yellow-400/60" />
        {/* Buildings */}
        <div className="absolute top-1/4 left-4 w-1/6 h-1/3 bg-gray-700/70 rounded-t-lg" />
        <div className="absolute top-1/4 right-4 w-1/6 h-1/3 bg-gray-700/70 rounded-t-lg" />
        {/* Neon signs */}
        <div className="absolute top-1/4 left-6 px-2 py-0.5 text-[8px] bg-pink-500 text-white rounded animate-pulse">CAFE</div>
        <div className="absolute top-1/4 right-6 px-2 py-0.5 text-[8px] bg-cyan-400 text-black rounded animate-pulse">BANK</div>
        {/* Street lamps */}
        <div className="absolute bottom-1/4 left-10 w-1 h-1/4 bg-gray-400" />
        <div className="absolute bottom-1/4 left-10 w-3 h-3 bg-yellow-300 rounded-full -translate-x-1 animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-1 h-1/4 bg-gray-400" />
        <div className="absolute bottom-1/4 right-10 w-3 h-3 bg-yellow-300 rounded-full translate-x-1 animate-pulse" />
      </div>
    );
  }

  if (locationId === 'cafe') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #3e2723 0%, #5d4037 50%, #795548 100%)',
          }}
        />
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-amber-900/50" />
        {/* Counter */}
        <div className="absolute top-1/3 right-8 w-1/3 h-1/4 bg-amber-800 rounded-lg border-2 border-amber-700" />
        <div className="absolute top-1/3 right-1/3 w-12 h-12 bg-amber-950 rounded-full" />
        {/* Tables */}
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-amber-700/80 rounded-full border-2 border-amber-600" />
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-amber-700/80 rounded-full border-2 border-amber-600" />
        {/* Hanging lights */}
        <div className="absolute top-2 left-1/4 w-1 h-8 bg-gray-400" />
        <div className="absolute top-10 left-1/4 -translate-x-1/2 w-6 h-6 bg-yellow-300 rounded-full animate-pulse" />
        <div className="absolute top-2 left-2/3 w-1 h-8 bg-gray-400" />
        <div className="absolute top-10 left-2/3 -translate-x-1/2 w-6 h-6 bg-yellow-300 rounded-full animate-pulse" />
      </div>
    );
  }

  if (locationId === 'park') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1b5e20 0%, #388e3c 50%, #66bb6a 100%)',
          }}
        />
        {/* Path */}
        <div className="absolute bottom-0 left-1/4 right-1/4 h-1/2 bg-amber-200/40 rounded-t-full" />
        {/* Pond */}
        <div className="absolute top-1/3 right-1/4 w-1/4 h-1/4 bg-blue-400/60 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-1/4 h-1/4 rounded-full" style={{ boxShadow: 'inset 0 0 30px rgba(255,255,255,0.3)' }} />
        {/* Trees */}
        <Tree x="10" y="30" />
        <Tree x="80" y="35" />
        <Tree x="15" y="65" />
        <Tree x="85" y="70" />
        {/* Roses */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-500 text-2xl"
            style={{
              left: `${10 + i * 11}%`,
              top: `${70 + (i % 3) * 8}%`,
            }}
          >
            ✿
          </div>
        ))}
      </div>
    );
  }

  if (locationId === 'station') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #263238 0%, #37474f 50%, #455a64 100%)',
          }}
        />
        {/* Platform */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gray-700/60" />
        {/* Tracks */}
        <div className="absolute bottom-1/4 left-0 right-0 h-1 bg-yellow-400/60" />
        <div className="absolute bottom-1/5 left-0 right-0 h-1 bg-yellow-400/60" />
        {/* Pillars */}
        <div className="absolute top-1/4 left-1/4 w-4 h-1/2 bg-gray-800" />
        <div className="absolute top-1/4 left-2/4 w-4 h-1/2 bg-gray-800" />
        <div className="absolute top-1/4 left-3/4 w-4 h-1/2 bg-gray-800" />
        {/* Sign */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-400 text-black text-xs font-bold rounded">
          駅 NEON晚
        </div>
      </div>
    );
  }

  if (locationId === 'hana_apt' || locationId === 'yuki_apt') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background:
              locationId === 'hana_apt'
                ? 'linear-gradient(135deg, #4a148c 0%, #6a1b9a 50%, #8e24aa 100%)'
                : 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%)',
          }}
        />
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-amber-900/40" />
        {/* Bed */}
        <div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-pink-300/40 rounded-lg border-2 border-pink-200/40" />
        <div className="absolute top-1/3 left-1/4 w-1/4 h-1/6 bg-white/30 rounded-t-lg" />
        {/* Mirror */}
        <div className="absolute top-1/4 right-1/4 w-16 h-1/3 bg-gradient-to-b from-white/60 to-white/20 rounded-lg border-4 border-gray-400" />
        {/* Desk */}
        <div className="absolute bottom-1/3 right-1/4 w-1/6 h-8 bg-amber-800/60 rounded" />
        {/* Window with city view */}
        <div className="absolute top-1/4 left-1/2 w-1/4 h-1/4 bg-gradient-to-b from-blue-900 to-purple-900 rounded-lg border-4 border-amber-900">
          <div className="absolute inset-0 flex items-center justify-around">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-yellow-300 rounded-full" style={{ opacity: Math.random() }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (locationId === 'bank_lobby') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #3e2723 0%, #6d4c41 50%, #8d6e63 100%)',
          }}
        />
        {/* Marble floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-amber-100/20" />
        {/* Counter */}
        <div className="absolute top-1/3 right-1/4 w-1/2 h-1/4 bg-amber-800/80 rounded-lg border-2 border-amber-700" />
        {/* Camera */}
        <div className="absolute top-2 left-4 w-6 h-4 bg-gray-800 rounded-sm border border-gray-600">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </div>
        {/* Pillars */}
        <div className="absolute top-1/4 left-1/4 w-6 h-1/2 bg-amber-900/60 rounded-t" />
        <div className="absolute top-1/4 right-1/4 w-6 h-1/2 bg-amber-900/60 rounded-t" />
        {/* Door to basement */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-20 h-1/3 bg-gray-900 rounded-t-lg border-2 border-gray-700">
          <div className="absolute inset-2 border border-gray-600 rounded" />
          <div className="absolute top-1/2 right-2 w-2 h-2 bg-yellow-400 rounded-full" />
        </div>
      </div>
    );
  }

  if (locationId === 'bank_basement') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1c1c1c 0%, #2c2c2c 50%, #3c3c3c 100%)',
          }}
        />
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gray-900/60" />
        {/* Emergency lights */}
        <div className="absolute top-2 left-1/4 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        <div className="absolute top-2 right-1/4 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        {/* Pipes */}
        <div className="absolute top-0 left-0 right-0 h-6 bg-gray-700" />
        <div className="absolute top-6 left-1/3 w-2 h-1/4 bg-gray-600" />
        {/* Crates */}
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-amber-900/60 rounded border-2 border-amber-950" />
        <div className="absolute top-1/2 right-1/4 w-16 h-20 bg-amber-900/60 rounded border-2 border-amber-950" />
        {/* Door to archive */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-24 h-1/3 bg-gray-800 rounded-t-lg border-2 border-gray-700">
          <div className="absolute inset-2 border border-gray-600 rounded" />
          <div className="absolute top-1/2 left-2 text-yellow-400 text-xs">EXIT</div>
        </div>
      </div>
    );
  }

  if (locationId === 'bank_archive') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #4e342e 0%, #6d4c41 50%, #795548 100%)',
          }}
        />
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-amber-900/40" />
        {/* Shelves */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute top-1/4 bg-amber-950/70 rounded border border-amber-900"
            style={{
              left: `${10 + i * 18}%`,
              width: '12%',
              height: '50%',
            }}
          >
            {[0, 1, 2, 3].map((j) => (
              <div
                key={j}
                className="absolute left-0 right-0 h-1 bg-amber-700"
                style={{ top: `${25 + j * 20}%` }}
              />
            ))}
          </div>
        ))}
        {/* Hanging lamp */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-8 bg-gray-400" />
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-4 bg-yellow-300/80 rounded-b" />
      </div>
    );
  }

  if (locationId === 'bank_vault') {
    return (
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #212121 0%, #424242 50%, #616161 100%)',
          }}
        />
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gray-700/60" />
        {/* Vault door (closed) */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-1/3 h-1/2 bg-gray-800 rounded-full border-8 border-gray-700">
          <div className="absolute inset-4 rounded-full border-4 border-gray-600" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-900 rounded-full border-2 border-gray-600" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-12 bg-gray-700 origin-center" />
          {/* Lock pins */}
          {[0, 120, 240].map((deg) => (
            <div
              key={deg}
              className="absolute top-1/2 left-1/2 w-2 h-2 bg-yellow-400 rounded-full"
              style={{
                transform: `rotate(${deg}deg) translateY(-20px)`,
                transformOrigin: 'center',
              }}
            />
          ))}
        </div>
        {/* Spotlights */}
        <div className="absolute top-0 left-1/4 w-2 h-2 bg-yellow-200 rounded-full" />
        <div className="absolute top-2 left-1/4 w-32 h-32 bg-yellow-100/20 rounded-full blur-xl" />
        <div className="absolute top-0 right-1/4 w-2 h-2 bg-yellow-200 rounded-full" />
        <div className="absolute top-2 right-1/4 w-32 h-32 bg-yellow-100/20 rounded-full blur-xl" />
      </div>
    );
  }

  // Default
  return (
    <div
      className="absolute inset-0"
      style={{ background: accent + '40' }}
    />
  );
}

function Tree({ x, y }: { x: string; y: string }) {
  return (
    <div className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
      <div className="w-12 h-12 bg-green-700 rounded-full" />
      <div className="w-2 h-8 bg-amber-900 mx-auto" />
    </div>
  );
}
