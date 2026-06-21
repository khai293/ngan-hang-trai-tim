'use client';

import { useState } from 'react';
import { useGame } from '@/lib/game/store';
import { getLocation } from '@/lib/game/locations';
import { playSfx } from '@/lib/game/audio';

export function PhoneUI({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<'messages' | 'journal' | 'photos' | 'memories'>('messages');
  const messages = useGame((s) => s.messages);
  const photos = useGame((s) => s.photos);
  const memories = useGame((s) => s.memories);
  const inventory = useGame((s) => s.inventory);
  const trust = useGame((s) => s.trust);
  const heart = useGame((s) => s.heart);
  const mystery = useGame((s) => s.mystery);
  const chapter = useGame((s) => s.chapter);
  const flags = useGame((s) => s.flags);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: '3px solid rgba(255,255,255,0.15)',
          height: '85vh',
          maxHeight: '700px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Phone header */}
        <div className="bg-black/60 px-6 py-3 flex items-center justify-between border-b border-white/10">
          <div className="text-white font-semibold flex items-center gap-2">
            <span>📱</span>
            <span className="text-sm">Điện thoại Hana</span>
          </div>
          <button
            onClick={() => {
              playSfx('click');
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-black/40 border-b border-white/10">
          {[
            { id: 'messages', label: 'Tin nhắn', icon: '💬', count: messages.length },
            { id: 'journal', label: 'Nhật ký', icon: '📔', count: inventory.length },
            { id: 'photos', label: 'Ảnh', icon: '📷', count: photos.length },
            { id: 'memories', label: 'Ký ức', icon: '✨', count: memories.filter((m) => m.unlocked).length },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                playSfx('click');
                setTab(t.id as any);
              }}
              className={`flex-1 py-3 text-xs font-medium transition-all relative ${
                tab === t.id ? 'text-white bg-white/10' : 'text-white/50 hover:text-white/80'
              }`}
            >
              <div className="text-base mb-0.5">{t.icon}</div>
              {t.label}
              {t.count > 0 && (
                <span className="absolute top-1 right-2 w-4 h-4 rounded-full bg-pink-500 text-white text-[9px] flex items-center justify-center">
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4" style={{ height: 'calc(100% - 130px)' }}>
          {tab === 'messages' && (
            <div className="space-y-3">
              {messages.length === 0 ? (
                <EmptyState icon="💬" text="Chưa có tin nhắn nào" />
              ) : (
                messages.map((msg, i) => (
                  <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-pink-300 text-sm font-semibold">{msg.from}</span>
                      <span className="text-white/40 text-xs">{msg.time}</span>
                    </div>
                    <p className="text-white/90 text-sm">{msg.text}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'journal' && (
            <div className="space-y-2">
              <div className="bg-white/5 rounded-lg p-3 mb-3 border border-white/10">
                <div className="text-white/70 text-xs uppercase tracking-wider mb-2">
                  Trạng thái hiện tại
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <Stat label="Tin tưởng" value={trust} color="#4caf50" />
                  <Stat label="Tình cảm" value={heart} color="#ec407a" />
                  <Stat label="Nghi ngờ" value={mystery} color="#ff9800" />
                </div>
                <div className="mt-2 text-white/60 text-xs">
                  Chương {chapter}/7 · {Object.keys(flags).length} cờ đã đặt
                </div>
              </div>

              {inventory.map((item) => (
                <div key={item.id} className="bg-white/5 rounded-lg p-3 border border-white/10">
                  <div className="text-white font-semibold text-sm">{item.name}</div>
                  <div className="text-white/60 text-xs mt-1">{item.description}</div>
                </div>
              ))}
              {inventory.length === 0 && (
                <EmptyState icon="📔" text="Chưa có vật phẩm nào" />
              )}
            </div>
          )}

          {tab === 'photos' && (
            <div className="space-y-3">
              {photos.length === 0 ? (
                <EmptyState icon="📷" text="Chưa có ảnh nào. Tìm các điểm ảnh trong game!" />
              ) : (
                photos.map((photo) => {
                  const loc = getLocation(photo.location);
                  return (
                    <div
                      key={photo.id}
                      className="rounded-lg overflow-hidden border border-white/10"
                      style={{ background: loc?.bg }}
                    >
                      <div className="aspect-video flex items-center justify-center text-4xl">
                        📸
                      </div>
                      <div className="p-2 bg-black/50">
                        <div className="text-white text-xs font-semibold">{loc?.name}</div>
                        <div className="text-white/60 text-xs">{photo.caption}</div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'memories' && (
            <div className="space-y-3">
              {memories.map((memory) => (
                <div
                  key={memory.id}
                  className={`rounded-lg p-3 border ${
                    memory.unlocked
                      ? 'bg-pink-500/10 border-pink-500/30'
                      : 'bg-white/5 border-white/10 opacity-50'
                  }`}
                >
                  <div className="text-white font-semibold text-sm flex items-center gap-2">
                    {memory.unlocked ? '✨' : '🔒'}
                    {memory.unlocked ? memory.title : '???'}
                  </div>
                  {memory.unlocked && (
                    <p className="text-white/70 text-xs mt-1 italic">{memory.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="text-center">
      <div className="text-xs text-white/60 mb-1">{label}</div>
      <div className="text-lg font-bold" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

function EmptyState({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="text-center py-12 text-white/40">
      <div className="text-5xl mb-3 opacity-50">{icon}</div>
      <div className="text-sm">{text}</div>
    </div>
  );
}
