'use client';

import { useState, useEffect, useRef } from 'react';
import { useGame } from '@/lib/game/store';
import { playSfx, playMusic } from '@/lib/game/audio';

// ===================== STEALTH MINIGAME =====================
// Top-down stealth: player must reach exit while avoiding guard vision cones

interface Position { x: number; y: number; }

const FIELD_W = 100;
const FIELD_H = 100;
const PLAYER_SPEED = 1.0;
const GUARD_SPEED = 0.4;

const GUARD_PATH: Position[] = [
  { x: 80, y: 30 },
  { x: 80, y: 60 },
  { x: 20, y: 60 },
  { x: 20, y: 30 },
];

const EXIT_POS = { x: 50, y: 5 };

export function Stealth() {
  const completeMinigame = useGame((s) => s.completeMinigame);
  const startDialogue = useGame((s) => s.startDialogue);
  const [player, setPlayer] = useState<Position>({ x: 50, y: 92 });
  const [guard, setGuard] = useState<Position>({ x: 80, y: 30 });
  const [guardDir, setGuardDir] = useState<number>(0);
  const [guardPathIdx, setGuardPathIdx] = useState(1);
  const [detected, setDetected] = useState(false);
  const [won, setWon] = useState(false);
  const [timeHidden, setTimeHidden] = useState(0);
  const keysRef = useRef<Set<string>>(new Set());
  const rafRef = useRef<any>(null);
  const guardRafRef = useRef<any>(null);

  // Vision cone params
  const VISION_RANGE = 30;
  const VISION_ANGLE = 50; // degrees half-angle

  useEffect(() => {
    playMusic('stealth');

    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.key.toLowerCase());
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (guardRafRef.current) cancelAnimationFrame(guardRafRef.current);
    };
  }, []);

  // Player movement
  useEffect(() => {
    if (detected || won) return;

    const move = () => {
      const keys = keysRef.current;
      let dx = 0;
      let dy = 0;
      if (keys.has('arrowup') || keys.has('w')) dy -= PLAYER_SPEED;
      if (keys.has('arrowdown') || keys.has('s')) dy += PLAYER_SPEED;
      if (keys.has('arrowleft') || keys.has('a')) dx -= PLAYER_SPEED;
      if (keys.has('arrowright') || keys.has('d')) dx += PLAYER_SPEED;

      if (dx !== 0 || dy !== 0) {
        setPlayer((prev) => {
          const nx = Math.max(5, Math.min(95, prev.x + dx));
          const ny = Math.max(5, Math.min(95, prev.y + dy));
          if (Math.random() < 0.04) playSfx('step');
          return { x: nx, y: ny };
        });
      }
      rafRef.current = requestAnimationFrame(move);
    };
    rafRef.current = requestAnimationFrame(move);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [detected, won]);

  // Guard AI - moves along path AND checks detection + win
  useEffect(() => {
    if (detected || won) return;

    const moveGuard = () => {
      setGuard((prevGuard) => {
        const target = GUARD_PATH[guardPathIdx];
        const dx = target.x - prevGuard.x;
        const dy = target.y - prevGuard.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 1) {
          // Reached target, move to next
          const nextIdx = (guardPathIdx + 1) % GUARD_PATH.length;
          setGuardPathIdx(nextIdx);
          return prevGuard;
        }

        const newX = prevGuard.x + (dx / dist) * GUARD_SPEED;
        const newY = prevGuard.y + (dy / dist) * GUARD_SPEED;

        // Update facing direction
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        setGuardDir(angle);

        return { x: newX, y: newY };
      });
      guardRafRef.current = requestAnimationFrame(moveGuard);
    };
    guardRafRef.current = requestAnimationFrame(moveGuard);
    return () => {
      if (guardRafRef.current) cancelAnimationFrame(guardRafRef.current);
    };
  }, [guardPathIdx, detected, won]);

  // Detection check — wrap setState in setTimeout to avoid synchronous effect update
  useEffect(() => {
    if (detected || won) return;
    const dx = player.x - guard.x;
    const dy = player.y - guard.y;
    const dist = Math.hypot(dx, dy);

    if (dist > VISION_RANGE) {
      return;
    }

    const angleToPlayer = (Math.atan2(dy, dx) * 180) / Math.PI;
    let angleDiff = Math.abs(angleToPlayer - guardDir);
    if (angleDiff > 180) angleDiff = 360 - angleDiff;

    if (angleDiff < VISION_ANGLE) {
      // Detected! Use setTimeout to defer the setState
      setTimeout(() => {
        setDetected(true);
        playSfx('fail');
      }, 0);
    }
  }, [player, guard, guardDir, detected, won]);

  // Win check — defer setState
  useEffect(() => {
    if (detected || won) return;
    const dx = player.x - EXIT_POS.x;
    const dy = player.y - EXIT_POS.y;
    if (Math.hypot(dx, dy) < 8) {
      setTimeout(() => {
        setWon(true);
        playSfx('success');
        setTimeout(() => {
          completeMinigame('success');
          startDialogue('stealth_success');
        }, 1800);
      }, 0);
    }
  }, [player, detected, won]);

  const handleRetry = () => {
    setPlayer({ x: 50, y: 92 });
    setGuard({ x: 80, y: 30 });
    setGuardPathIdx(1);
    setDetected(false);
    setWon(false);
    setTimeHidden(0);
    playSfx('click');
  };

  // Calculate vision cone path
  const visionPath = (() => {
    const dirRad = (guardDir * Math.PI) / 180;
    const a1 = dirRad - (VISION_ANGLE * Math.PI) / 180;
    const a2 = dirRad + (VISION_ANGLE * Math.PI) / 180;
    const r = VISION_RANGE;
    const x1 = guard.x + r * Math.cos(a1);
    const y1 = guard.y + r * Math.sin(a1);
    const x2 = guard.x + r * Math.cos(a2);
    const y2 = guard.y + r * Math.sin(a2);
    return `M ${guard.x} ${guard.y} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1e 100%)' }}
    >
      <div className="max-w-3xl w-full">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-red-400 mb-1">🥷 TRỐN BẢO VỆ</h2>
          <p className="text-white/70 text-sm">
            Lén lút đến lối thoát (🚪) — tránh tầm nhìn của bảo vệ (nón đỏ)
          </p>
        </div>

        {/* Status */}
        <div className="flex justify-between items-center mb-4 px-4 py-2 bg-black/60 rounded-lg border border-white/10">
          <div className="text-white text-sm">
            <span className="text-white/60">Trạng thái:</span>{' '}
            <span className={`font-bold ${detected ? 'text-red-400' : won ? 'text-green-400' : 'text-yellow-400'}`}>
              {detected ? 'BỊ PHÁT HIỆN!' : won ? 'THOÁT THÀNH CÔNG!' : 'Đang ẩn nấp...'}
            </span>
          </div>
          <div className="text-white text-sm">
            <span className="text-white/60">Khoảng cách đến exit:</span>{' '}
            <span className="font-bold text-cyan-400">
              {Math.hypot(player.x - EXIT_POS.x, player.y - EXIT_POS.y).toFixed(0)}
            </span>
          </div>
        </div>

        {/* Field */}
        <div
          className="relative w-full mx-auto bg-gray-900 rounded-lg border-2 border-gray-700 overflow-hidden"
          style={{ aspectRatio: '1', maxWidth: '600px' }}
        >
          {/* Floor pattern */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(45deg, #333 25%, transparent 25%), linear-gradient(-45deg, #333 25%, transparent 25%)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Vision cone */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
            <path
              d={visionPath}
              fill={detected ? 'rgba(255,0,0,0.4)' : 'rgba(255,193,7,0.25)'}
              stroke={detected ? '#ff0000' : '#ffc107'}
              strokeWidth="0.3"
            />
          </svg>

          {/* Crates (cover) */}
          <div className="absolute" style={{ left: '30%', top: '40%', width: '12%', height: '12%' }}>
            <div className="w-full h-full bg-amber-900 rounded border-2 border-amber-950" />
          </div>
          <div className="absolute" style={{ left: '60%', top: '50%', width: '12%', height: '12%' }}>
            <div className="w-full h-full bg-amber-900 rounded border-2 border-amber-950" />
          </div>

          {/* Exit */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 text-3xl flex items-center justify-center"
            style={{
              left: `${EXIT_POS.x}%`,
              top: `${EXIT_POS.y}%`,
              filter: won ? 'drop-shadow(0 0 12px #22c55e)' : 'none',
            }}
          >
            🚪
          </div>

          {/* Guard */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${guard.x}%`, top: `${guard.y}%` }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xl border-2"
              style={{
                background: detected ? '#dc2626' : '#ef4444',
                borderColor: '#fff',
                boxShadow: '0 0 12px rgba(239,68,68,0.6)',
              }}
            >
              🛡️
            </div>
          </div>

          {/* Player */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${player.x}%`, top: `${player.y}%` }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-base border-2 border-white"
              style={{
                background: '#7e57c2',
                boxShadow: detected ? '0 0 15px #ff0000' : '0 0 10px #7e57c2',
              }}
            >
              🧝
            </div>
          </div>

          {/* Detection overlay */}
          {detected && (
            <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center">
              <div className="text-white text-4xl font-bold animate-pulse">!</div>
            </div>
          )}
        </div>

        {/* Controls hint */}
        <div className="mt-4 flex justify-between items-center">
          <div className="text-white/60 text-xs">
            <kbd className="px-1.5 py-0.5 bg-white/20 rounded">WASD</kbd> Di chuyển · Tránh nón đỏ
          </div>
          {detected && (
            <button
              onClick={handleRetry}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Thử lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
