'use client';

import { useState, useEffect, useRef } from 'react';
import { useGame } from '@/lib/game/store';
import { playSfx, playMusic } from '@/lib/game/audio';

// ===================== LOCKPICK MINIGAME =====================
// 3-layer timing game: rotating needle must stop in green zone

const LAYERS = 3;
const GREEN_ZONE_SIZE = 60; // degrees
const GREEN_ZONE_STARTS = [20, 140, 260]; // different per layer

export function Lockpick() {
  const completeMinigame = useGame((s) => s.completeMinigame);
  const startDialogue = useGame((s) => s.startDialogue);
  const [currentLayer, setCurrentLayer] = useState(0);
  const [angles, setAngles] = useState<number[]>([0, 0, 0]);
  const [directions, setDirections] = useState<number[]>([1, -1, 1]);
  const [speeds] = useState<number[]>([2.5, 3.5, 4.5]);
  const [locked, setLocked] = useState<boolean[]>([false, false, false]);
  const [failed, setFailed] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [attempts, setAttempts] = useState(3);
  const animRef = useRef<any>(null);

  useEffect(() => {
    playMusic('stealth');
  }, []);

  // Animation loop
  useEffect(() => {
    if (failed || succeeded || locked[currentLayer]) return;
    let lastAngle = angles[currentLayer];

    const animate = () => {
      lastAngle += directions[currentLayer] * speeds[currentLayer];
      if (lastAngle >= 360) lastAngle -= 360;
      if (lastAngle < 0) lastAngle += 360;

      setAngles((prev) => {
        const next = [...prev];
        next[currentLayer] = lastAngle;
        return next;
      });
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [currentLayer, directions, speeds, failed, succeeded, locked]);

  const handleLock = () => {
    if (failed || succeeded) return;
    const angle = angles[currentLayer];
    const start = GREEN_ZONE_STARTS[currentLayer];
    const end = (start + GREEN_ZONE_SIZE) % 360;

    let inZone: boolean;
    if (start < end) {
      inZone = angle >= start && angle <= end;
    } else {
      inZone = angle >= start || angle <= end;
    }

    if (inZone) {
      playSfx('unlock');
      const newLocked = [...locked];
      newLocked[currentLayer] = true;
      setLocked(newLocked);

      if (currentLayer + 1 >= LAYERS) {
        // All done!
        setSucceeded(true);
        playSfx('success');
        setTimeout(() => {
          completeMinigame('success');
          startDialogue('lockpick_success');
        }, 2000);
      } else {
        setTimeout(() => {
          setCurrentLayer(currentLayer + 1);
        }, 600);
      }
    } else {
      playSfx('fail');
      const newAttempts = attempts - 1;
      setAttempts(newAttempts);
      if (newAttempts <= 0) {
        setFailed(true);
      } else {
        // Reset current layer, randomize direction
        setDirections((prev) => {
          const next = [...prev];
          next[currentLayer] = next[currentLayer] * -1;
          return next;
        });
      }
    }
  };

  const handleRetry = () => {
    setAngles([0, 0, 0]);
    setDirections([1, -1, 1]);
    setLocked([false, false, false]);
    setFailed(false);
    setSucceeded(false);
    setAttempts(3);
    setCurrentLayer(0);
    playSfx('click');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1e 100%)' }}
    >
      <div className="max-w-2xl w-full">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-yellow-400 mb-2">🔓 MỞ KÉT SẮT</h2>
          <p className="text-white/70 text-sm">
            Bấm LOCK khi kim vào vùng XANH. 3 lớp khóa — mỗi lớp nhanh hơn lớp trước.
          </p>
        </div>

        {/* Layer progress */}
        <div className="flex justify-center gap-2 mb-6">
          {Array.from({ length: LAYERS }).map((_, i) => (
            <div
              key={i}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                locked[i]
                  ? 'bg-green-500 text-white'
                  : i === currentLayer
                  ? 'bg-yellow-500 text-black animate-pulse'
                  : 'bg-gray-700 text-gray-400'
              }`}
            >
              Lớp {i + 1}
            </div>
          ))}
        </div>

        {/* Lock dial visualization */}
        <div className="flex justify-center mb-6">
          <div className="relative w-80 h-80">
            {/* Outer ring */}
            <div
              className="absolute inset-0 rounded-full border-8 border-gray-700"
              style={{
                background:
                  'radial-gradient(circle, #1a1a2e 0%, #0a0a1e 100%)',
                boxShadow: 'inset 0 0 30px rgba(0,0,0,0.6), 0 0 40px rgba(255, 215, 0, 0.3)',
              }}
            />

            {/* Green zone arc for current layer */}
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <defs>
                <radialGradient id="zoneGrad">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0.1" />
                </radialGradient>
              </defs>
              {/* Draw green zone */}
              {(() => {
                const start = GREEN_ZONE_STARTS[currentLayer];
                const end = (start + GREEN_ZONE_SIZE) % 360;
                const startRad = (start * Math.PI) / 180;
                const endRad = (end * Math.PI) / 180;
                const x1 = 100 + 90 * Math.cos(startRad);
                const y1 = 100 + 90 * Math.sin(startRad);
                const x2 = 100 + 90 * Math.cos(endRad);
                const y2 = 100 + 90 * Math.sin(endRad);
                const largeArc = GREEN_ZONE_SIZE > 180 ? 1 : 0;
                return (
                  <path
                    d={`M ${x1} ${y1} A 90 90 0 ${largeArc} 1 ${x2} ${y2} L 100 100 Z`}
                    fill="url(#zoneGrad)"
                    stroke="#22c55e"
                    strokeWidth="2"
                  />
                );
              })()}
              {/* Tick marks */}
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const x1 = 100 + 80 * Math.cos(angle);
                const y1 = 100 + 80 * Math.sin(angle);
                const x2 = 100 + 90 * Math.cos(angle);
                const y2 = 100 + 90 * Math.sin(angle);
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#666"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>

            {/* Rotating needle */}
            <div
              className="absolute inset-0 transition-none"
              style={{
                transform: `rotate(${angles[currentLayer]}deg)`,
              }}
            >
              <div
                className="absolute left-1/2 top-1/2 w-1 h-32 origin-bottom -translate-x-1/2 -translate-y-full"
                style={{
                  background: 'linear-gradient(to top, transparent, #ff5252)',
                  boxShadow: '0 0 10px #ff5252',
                }}
              />
            </div>

            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-800 border-2 border-gray-600" />

            {/* Locked overlay for current layer */}
            {locked[currentLayer] && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl">✓</div>
              </div>
            )}
          </div>
        </div>

        {/* Lock button */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handleLock}
            disabled={failed || succeeded || locked[currentLayer]}
            className="px-12 py-4 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 text-black font-bold text-xl shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all border-2 border-yellow-300"
          >
            🔒 LOCK
          </button>
        </div>

        {/* Attempts / Status */}
        <div className="mt-4 flex justify-between items-center px-4 py-2 bg-black/60 rounded-lg border border-white/10">
          <div className="text-white text-sm">
            <span className="text-white/60">Cơ hội:</span>{' '}
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="ml-1">
                {i < attempts ? '❤️' : '🖤'}
              </span>
            ))}
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            succeeded ? 'bg-green-500 text-white' : failed ? 'bg-red-500 text-white' : 'bg-yellow-500/30 text-yellow-300'
          }`}>
            {succeeded ? '✓ KÉT ĐÃ MỞ!' : failed ? '✗ THẤT BẠI' : '⏳ ĐANG MỞ...'}
          </div>
        </div>

        {/* Failure modal */}
        {failed && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-center">
            <div className="text-red-300 font-bold mb-2">💀 Mở khóa thất bại!</div>
            <button
              onClick={handleRetry}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Thử lại
            </button>
          </div>
        )}

        {succeeded && (
          <div className="mt-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-center animate-[fadeInUp_0.5s_ease-out]">
            <div className="text-green-300 font-bold text-lg mb-1">✨ KÉT SẮT ĐÃ MỞ!</div>
            <div className="text-white/70 text-sm">Bên trong là điều không tưởng nổi...</div>
          </div>
        )}
      </div>
    </div>
  );
}
