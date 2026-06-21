'use client';

import { useGame } from '@/lib/game/store';
import { playSfx } from '@/lib/game/audio';
import { useState } from 'react';

export function HUD({ onOpenPhone }: { onOpenPhone: () => void }) {
  const trust = useGame((s) => s.trust);
  const heart = useGame((s) => s.heart);
  const mystery = useGame((s) => s.mystery);
  const chapter = useGame((s) => s.chapter);
  const inventory = useGame((s) => s.inventory);
  const messages = useGame((s) => s.messages);
  const photos = useGame((s) => s.photos);
  const [showInventory, setShowInventory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const unreadMessages = messages.length;

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="max-w-7xl mx-auto p-3 md:p-4 flex items-center justify-between gap-2 md:gap-4 pointer-events-auto">
          {/* Left: Chapter indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10">
            <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-white text-xs md:text-sm font-medium">
              Chương {chapter}/7
            </span>
          </div>

          {/* Middle: Meters */}
          <div className="flex gap-2 md:gap-3 flex-1 max-w-2xl justify-center">
            <Meter label="Tin Tưởng" value={trust} color="#4caf50" icon="🤝" />
            <Meter label="Tình Cảm" value={heart} color="#ec407a" icon="💗" />
            <Meter label="Nghi Ngờ" value={mystery} color="#ff9800" icon="🔍" />
          </div>

          {/* Right: Phone button */}
          <button
            onClick={() => {
              playSfx('click');
              onOpenPhone();
            }}
            className="relative px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition-all flex items-center gap-1.5"
          >
            <PhoneIcon />
            {unreadMessages > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
            <span className="hidden md:inline text-sm">Điện thoại</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => {
              playSfx('click');
              setShowSettings(true);
            }}
            className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition-all"
            title="Cài đặt"
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Quick inventory button (bottom-left) */}
      <button
        onClick={() => {
          playSfx('click');
          setShowInventory(true);
        }}
        className="fixed bottom-4 left-4 z-40 px-4 py-2 rounded-lg bg-black/70 backdrop-blur-sm border border-white/20 text-white hover:bg-black/90 transition-all flex items-center gap-2"
      >
        <span>🎒</span>
        <span className="text-sm">{inventory.length}</span>
      </button>

      {/* Inventory modal */}
      {showInventory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.8)' }}
          onClick={() => setShowInventory(false)}
        >
          <div
            className="max-w-lg w-full rounded-xl p-6 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
              border: '2px solid rgba(255,255,255,0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white mb-4">🎒 Túi đồ</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {inventory.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-white/5 border border-white/10"
                >
                  <div className="text-white font-semibold text-sm">{item.name}</div>
                  <div className="text-white/60 text-xs mt-1">{item.description}</div>
                </div>
              ))}
              {inventory.length === 0 && (
                <div className="text-white/40 text-center py-8">Chưa có vật phẩm nào</div>
              )}
            </div>
            <button
              onClick={() => setShowInventory(false)}
              className="mt-4 w-full px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* Settings modal */}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </>
  );
}

function Meter({
  label,
  value,
  color,
  icon,
}: {
  label: string;
  value: number;
  color: string;
  icon: string;
}) {
  return (
    <div className="flex-1 px-2 md:px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] md:text-xs text-white/80 flex items-center gap-1">
          <span>{icon}</span>
          <span className="hidden sm:inline">{label}</span>
        </span>
        <span className="text-[10px] md:text-xs font-bold" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${value}%`,
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 8px ${color}80`,
          }}
        />
      </div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M17 1H7a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm-5 20c-.83 0-1.5-.67-1.5-1.5S11.17 18 12 18s1.5.67 1.5 1.5S12.83 21 12 21zm5-4H7V4h10v13z" />
    </svg>
  );
}

function SettingsModal({ onClose }: { onClose: () => void }) {
  const musicEnabled = useGame((s) => s.musicEnabled);
  const sfxEnabled = useGame((s) => s.sfxEnabled);
  const textSpeed = useGame((s) => s.textSpeed);
  const toggleMusic = useGame((s) => s.toggleMusic);
  const toggleSfx = useGame((s) => s.toggleSfx);
  const setTextSpeed = useGame((s) => s.setTextSpeed);
  const resetGame = useGame((s) => s.resetGame);
  const setScene = useGame((s) => s.setScene);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)' }}
      onClick={onClose}
    >
      <div
        className="max-w-md w-full rounded-xl p-6 shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: '2px solid rgba(255,255,255,0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold text-white mb-4">⚙️ Cài đặt</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
            <span className="text-white">🎵 Âm nhạc</span>
            <button
              onClick={() => {
                toggleMusic();
                playSfx('click');
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                musicEnabled ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
              }`}
            >
              {musicEnabled ? 'Bật' : 'Tắt'}
            </button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
            <span className="text-white">🔊 Hiệu ứng</span>
            <button
              onClick={() => {
                toggleSfx();
                playSfx('click');
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                sfxEnabled ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
              }`}
            >
              {sfxEnabled ? 'Bật' : 'Tắt'}
            </button>
          </div>

          <div className="p-3 rounded-lg bg-white/5">
            <div className="text-white mb-2">⌨️ Tốc độ chữ</div>
            <div className="flex gap-2">
              {(['slow', 'normal', 'fast'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setTextSpeed(s);
                    playSfx('click');
                  }}
                  className={`flex-1 px-3 py-1.5 rounded text-sm ${
                    textSpeed === s ? 'bg-pink-500 text-white' : 'bg-white/10 text-white/70'
                  }`}
                >
                  {s === 'slow' ? 'Chậm' : s === 'normal' ? 'Vừa' : 'Nhanh'}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              if (confirm('Bạn có chắc muốn xóa toàn bộ tiến trình?')) {
                resetGame();
                setScene('title');
                onClose();
              }
            }}
            className="w-full px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300 hover:bg-red-500/30"
          >
            🗑️ Chơi lại từ đầu
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
        >
          Đóng
        </button>
      </div>
    </div>
  );
}
