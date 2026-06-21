'use client';

import { useGame } from '@/lib/game/store';
import { LOCATIONS, getLocation } from '@/lib/game/locations';
import { playSfx, playMusic } from '@/lib/game/audio';
import { PhoneUI } from './PhoneUI';
import { HUD } from './HUD';
import { useState } from 'react';
import { LocationData } from '@/lib/game/types';

const ICON_MAP: Record<string, JSX.Element> = {
  city: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path d="M2 22h20V8l-4 2V8l-4 2V6h-4v6l-4-2v10h-2v2h18v-2H2z" fill="currentColor" />
    </svg>
  ),
  coffee: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path d="M4 19h12v-9H4v9zm12-7h2a2 2 0 0 1 0 4h-2v-4zM6 8c0-3 2-5 4-5M11 8c0-3 2-5 4-5" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  ),
  tree: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path d="M12 2C9 6 6 9 6 13a6 6 0 0 0 12 0c0-4-3-7-6-11z" fill="currentColor" />
      <rect x="11" y="14" width="2" height="8" fill="#5d4037" />
    </svg>
  ),
  train: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="5" y="3" width="14" height="14" rx="2" fill="currentColor" />
      <circle cx="9" cy="14" r="1.5" fill="#fff" />
      <circle cx="15" cy="14" r="1.5" fill="#fff" />
      <path d="M5 17l-2 4M19 17l2 4M9 7h6" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path d="M3 12L12 4l9 8v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1v-9z" fill="currentColor" />
    </svg>
  ),
  bank: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path d="M3 21h18v-2H3v2zm1-4h16v-2H4v2zm1-4h14l-7-7-7 7z" fill="currentColor" />
      <rect x="6" y="13" width="1.5" height="4" fill="#fff" />
      <rect x="10" y="13" width="1.5" height="4" fill="#fff" />
      <rect x="12.5" y="13" width="1.5" height="4" fill="#fff" />
      <rect x="16.5" y="13" width="1.5" height="4" fill="#fff" />
    </svg>
  ),
  basement: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="3" y="3" width="18" height="18" rx="1" fill="currentColor" />
      <path d="M3 12h18M12 3v18" stroke="#000" strokeWidth="1" opacity="0.4" />
    </svg>
  ),
  archive: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="3" y="4" width="18" height="4" fill="currentColor" />
      <rect x="4" y="8" width="16" height="3" fill="currentColor" opacity="0.7" />
      <rect x="4" y="11" width="16" height="3" fill="currentColor" opacity="0.5" />
      <rect x="4" y="14" width="16" height="3" fill="currentColor" opacity="0.3" />
      <rect x="4" y="17" width="16" height="3" fill="currentColor" opacity="0.2" />
    </svg>
  ),
  vault: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <circle cx="12" cy="12" r="6" fill="none" stroke="#000" strokeWidth="1.5" opacity="0.4" />
      <circle cx="12" cy="12" r="3" fill="#000" opacity="0.6" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
};

export function MapView() {
  const setLocation = useGame((s) => s.setLocation);
  const setScene = useGame((s) => s.setScene);
  const flags = useGame((s) => s.flags);
  const chapter = useGame((s) => s.chapter);
  const currentLocation = useGame((s) => s.currentLocation);
  const [showPhone, setShowPhone] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedLoc, setSelectedLoc] = useState<LocationData | null>(null);

  const handleSelect = (loc: LocationData) => {
    if (!loc.available(flags, chapter)) {
      playSfx('fail');
      return;
    }
    playSfx('click');
    setSelectedLoc(loc);
  };

  const handleEnter = () => {
    if (!selectedLoc) return;
    playSfx('success');
    setLocation(selectedLoc.id);
    setScene('explore');
    // Set music based on location
    if (selectedLoc.id.includes('bank_basement') || selectedLoc.id.includes('bank_vault')) {
      playMusic('stealth');
    } else if (selectedLoc.id.includes('bank')) {
      playMusic('mystery');
    } else if (selectedLoc.id === 'park' || selectedLoc.id === 'cafe') {
      playMusic('romantic');
    } else {
      playMusic('mystery');
    }
  };

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a0a1e 0%, #16213e 50%, #1a1a2e 100%)',
      }}
    >
      <HUD onOpenPhone={() => setShowPhone(true)} />

      {/* Map title */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none">
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wider drop-shadow-lg">
          Thành phố Neon晚
        </h2>
        <div className="text-sm text-pink-300/70 italic mt-1">
          Chương {chapter} — Hãy chọn nơi để đến
        </div>
      </div>

      {/* Stylized map background */}
      <div className="absolute inset-0">
        <svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* River */}
          <path
            d="M 0 350 Q 200 320 400 360 Q 600 400 800 340 Q 900 320 1000 350 L 1000 380 Q 900 360 800 380 Q 600 430 400 390 Q 200 350 0 380 Z"
            fill="#1a237e"
            opacity="0.4"
          />
          {/* Roads */}
          <g stroke="#37474f" strokeWidth="3" fill="none" opacity="0.5">
            <line x1="0" y1="200" x2="1000" y2="200" />
            <line x1="0" y1="500" x2="1000" y2="500" />
            <line x1="250" y1="0" x2="250" y2="700" />
            <line x1="500" y1="0" x2="500" y2="700" />
            <line x1="750" y1="0" x2="750" y2="700" />
          </g>
          {/* Buildings */}
          {Array.from({ length: 30 }).map((_, i) => {
            const x = ((i * 137) % 950) + 20;
            const y = ((i * 89) % 600) + 50;
            const w = 30 + (i % 4) * 15;
            const h = 30 + (i % 3) * 20;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={w}
                height={h}
                fill="#1a1a2e"
                stroke="#37474f"
                strokeWidth="0.5"
                opacity="0.5"
              />
            );
          })}
        </svg>
      </div>

      {/* Location pins */}
      <div className="relative w-full h-screen max-w-7xl mx-auto p-4">
        {LOCATIONS.map((loc) => {
          const available = loc.available(flags, chapter);
          const isCurrent = currentLocation === loc.id;
          const isHovered = hoveredId === loc.id;
          return (
            <button
              key={loc.id}
              onClick={() => handleSelect(loc)}
              onMouseEnter={() => setHoveredId(loc.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 group"
              style={{
                left: `${loc.x}%`,
                top: `${loc.y}%`,
                opacity: available ? 1 : 0.3,
                cursor: available ? 'pointer' : 'not-allowed',
                zIndex: isHovered ? 20 : 10,
              }}
            >
              {/* Pin shadow */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-3 h-1 rounded-full"
                style={{ background: 'rgba(0,0,0,0.5)' }}
              />

              {/* Pin */}
              <div
                className="relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-white transition-all duration-200"
                style={{
                  background: available ? loc.accent : '#37474f',
                  transform: isHovered ? 'scale(1.15)' : 'scale(1)',
                  boxShadow: isCurrent
                    ? `0 0 30px ${loc.accent}, 0 0 60px ${loc.accent}80`
                    : isHovered
                    ? `0 0 20px ${loc.accent}80`
                    : `0 4px 12px rgba(0,0,0,0.5)`,
                  border: isCurrent ? '3px solid #fff' : '2px solid rgba(255,255,255,0.3)',
                }}
              >
                <div className="w-7 h-7 md:w-8 md:h-8">
                  {ICON_MAP[loc.icon] || ICON_MAP.city}
                </div>
                {/* Pulse for current */}
                {isCurrent && (
                  <div
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{ background: loc.accent, opacity: 0.3 }}
                  />
                )}
                {/* Lock icon if not available */}
                {!available && (
                  <div className="absolute -top-1 -right-1 text-xs">🔒</div>
                )}
              </div>

              {/* Name label */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap px-2 py-1 rounded text-xs font-medium transition-all duration-200"
                style={{
                  background: 'rgba(0,0,0,0.7)',
                  color: isHovered ? loc.accent : 'white',
                  opacity: isHovered || isCurrent ? 1 : 0.8,
                }}
              >
                {loc.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Location detail panel */}
      {selectedLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setSelectedLoc(null)}
        >
          <div
            className="max-w-md w-full rounded-xl p-6 shadow-2xl animate-[scaleIn_0.2s_ease-out]"
            style={{
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
              border: `2px solid ${selectedLoc.accent}`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-16 h-16 rounded-lg flex items-center justify-center"
                style={{ background: selectedLoc.accent }}
              >
                <div className="w-10 h-10 text-white">{ICON_MAP[selectedLoc.icon]}</div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{selectedLoc.name}</h3>
                <div className="text-xs text-pink-300 mt-1">
                  {selectedLoc.id === currentLocation ? '✓ Vị trí hiện tại' : ''}
                </div>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              {selectedLoc.description}
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleEnter}
                className="flex-1 px-4 py-3 rounded-lg font-semibold text-white transition-all hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${selectedLoc.accent}, ${selectedLoc.accent}cc)`,
                  boxShadow: `0 4px 20px ${selectedLoc.accent}80`,
                }}
              >
                Đến đây →
              </button>
              <button
                onClick={() => setSelectedLoc(null)}
                className="px-4 py-3 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Phone overlay */}
      {showPhone && <PhoneUI onClose={() => setShowPhone(false)} />}

      <style jsx global>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
