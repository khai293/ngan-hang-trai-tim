'use client';

import { useState } from 'react';
import { useGame } from '@/lib/game/store';
import { playSfx } from '@/lib/game/audio';

// ===================== CLUE COLLECTION MINIGAME =====================
// Find hidden clues in a scene, then connect them via deduction diagram

interface Clue {
  id: string;
  x: number;
  y: number;
  label: string;
  description: string;
  found: boolean;
}

const INITIAL_CLUES: Clue[] = [
  {
    id: 'c1',
    x: 18,
    y: 30,
    label: 'Hồ sơ Hana',
    description: 'Hồ sơ với tên Hana. Ghi chú: "Đang được bảo vệ."',
    found: false,
  },
  {
    id: 'c2',
    x: 75,
    y: 25,
    label: 'Ảnh cũ',
    description: 'Ảnh chụp Hana lúc nhỏ ở công viên. Người chụp không rõ.',
    found: false,
  },
  {
    id: 'c3',
    x: 30,
    y: 70,
    label: 'Bức thư tay',
    description: 'Thư không ký tên. Viết: "Cho Hana — người tôi đã đợi."',
    found: false,
  },
  {
    id: 'c4',
    x: 65,
    y: 75,
    label: 'Bó hoa hồng',
    description: 'Hoa hồng đã sấy khô — bó đẹp như mới. Bên trong có nhãn "Cho H".',
    found: false,
  },
  {
    id: 'c5',
    x: 88,
    y: 60,
    label: 'Bút danh',
    description: 'Tài liệu: bài báo đầu tiên của Hana — do một "Y.A." gửi biên tập.',
    found: false,
  },
];

const CONNECTIONS: Array<[string, string, string]> = [
  ['c1', 'c2', 'Hana đang được theo dõi từ nhỏ'],
  ['c2', 'c3', 'Có người quan tâm Hana lâu năm'],
  ['c3', 'c4', 'Người đó là một người lãng mạn'],
  ['c4', 'c5', 'Y.A. = Yuki Asakura'],
];

export function ClueCollection() {
  const completeMinigame = useGame((s) => s.completeMinigame);
  const [clues, setClues] = useState<Clue[]>(INITIAL_CLUES);
  const [phase, setPhase] = useState<'find' | 'connect' | 'done'>('find');
  const [selected, setSelected] = useState<string | null>(null);
  const [connections, setConnections] = useState<Array<[string, string]>>([]);

  const foundCount = clues.filter((c) => c.found).length;

  const handleClueClick = (id: string) => {
    if (phase !== 'find') return;
    playSfx('success');
    setClues((prev) =>
      prev.map((c) => (c.id === id ? { ...c, found: true } : c))
    );
    if (foundCount + 1 === clues.length) {
      setTimeout(() => setPhase('connect'), 800);
    }
  };

  const handleConnectClick = (id: string) => {
    if (phase !== 'connect') return;
    if (!selected) {
      setSelected(id);
      playSfx('beep');
    } else if (selected === id) {
      setSelected(null);
      playSfx('click');
    } else {
      // Try to connect
      const exists = connections.some(
        ([a, b]) => (a === selected && b === id) || (a === id && b === selected)
      );
      if (exists) {
        playSfx('fail');
        setSelected(null);
        return;
      }
      const valid = CONNECTIONS.some(
        ([a, b]) => (a === selected && b === id) || (a === id && b === selected)
      );
      if (valid) {
        playSfx('success');
        setConnections([...connections, [selected, id]]);
        setSelected(null);
        if (connections.length + 1 === CONNECTIONS.length) {
          setTimeout(() => {
            setPhase('done');
            playSfx('unlock');
            setTimeout(() => {
              completeMinigame('success');
            }, 2500);
          }, 500);
        }
      } else {
        playSfx('fail');
        setSelected(null);
      }
    }
  };

  const getClue = (id: string) => clues.find((c) => c.id === id)!;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1e 100%)' }}
    >
      <div className="max-w-3xl w-full">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-amber-400 mb-1">🔍 THU THẬP MANH MỐI</h2>
          <p className="text-white/70 text-sm">
            {phase === 'find' && 'Tìm các manh mối ẩn trong phòng. Click để thu thập.'}
            {phase === 'connect' && 'Kết nối các manh mối có liên quan. Click 2 manh mối để nối.'}
            {phase === 'done' && '✨ Đã kết nối tất cả manh mối!'}
          </p>
        </div>

        {/* Progress */}
        <div className="flex justify-between items-center mb-4 px-4 py-2 bg-black/60 rounded-lg border border-white/10">
          <div className="text-white text-sm">
            <span className="text-white/60">Giai đoạn:</span>{' '}
            <span className="font-bold text-amber-400">
              {phase === 'find' ? `Tìm (${foundCount}/${clues.length})` :
               phase === 'connect' ? `Nối (${connections.length}/${CONNECTIONS.length})` :
               'Hoàn thành!'}
            </span>
          </div>
          <div className="text-white/60 text-xs">
            Suy luận logic
          </div>
        </div>

        {/* Scene */}
        <div
          className="relative w-full mx-auto rounded-lg border-2 border-amber-700 overflow-hidden"
          style={{
            aspectRatio: '4/3',
            maxWidth: '700px',
            background: 'linear-gradient(135deg, #4e342e 0%, #6d4c41 50%, #795548 100%)',
          }}
        >
          {/* Shelves background */}
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="absolute bg-amber-950/40 border border-amber-900/50"
              style={{
                left: `${10 + i * 18}%`,
                top: '15%',
                width: '12%',
                height: '70%',
              }}
            />
          ))}

          {/* Found clue markers */}
          {clues.map((clue) => {
            const connectedAs = connections.find(([a, b]) => a === clue.id || b === clue.id);
            const isSelected = selected === clue.id;
            return (
              <button
                key={clue.id}
                onClick={() => phase === 'find' ? handleClueClick(clue.id) : handleConnectClick(clue.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2 transition-all"
                style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
              >
                {clue.found ? (
                  <div
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                      isSelected ? 'scale-110' : 'scale-100'
                    }`}
                    style={{
                      background: phase === 'connect'
                        ? (connectedAs ? '#22c55e' : isSelected ? '#06b6d4' : '#f59e0b')
                        : '#22c55e',
                      color: 'white',
                      boxShadow: `0 0 ${isSelected ? '20px' : '10px'} ${
                        connectedAs ? '#22c55e' : isSelected ? '#06b6d4' : '#f59e0b'
                      }`,
                      border: `2px solid white`,
                    }}
                  >
                    {clue.label}
                    {phase === 'connect' && connectedAs && ' ✓'}
                  </div>
                ) : (
                  <div
                    className="w-8 h-8 rounded-full bg-amber-400/40 border-2 border-amber-400 animate-ping-slow flex items-center justify-center"
                    style={{ animation: 'pulse 2s ease-in-out infinite' }}
                  >
                    <div className="w-3 h-3 bg-amber-300 rounded-full" />
                  </div>
                )}
              </button>
            );
          })}

          {/* Connection lines (SVG) */}
          {phase !== 'find' && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {connections.map(([a, b], i) => {
                const ca = getClue(a);
                const cb = getClue(b);
                return (
                  <line
                    key={i}
                    x1={`${ca.x}%`}
                    y1={`${ca.y}%`}
                    x2={`${cb.x}%`}
                    y2={`${cb.y}%`}
                    stroke="#22c55e"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                );
              })}
              {selected && phase === 'connect' && (
                <circle
                  cx={`${getClue(selected).x}%`}
                  cy={`${getClue(selected).y}%`}
                  r="30"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
              )}
            </svg>
          )}

          {/* Done overlay */}
          {phase === 'done' && (
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-center p-4">
              <div className="text-4xl mb-3">✨</div>
              <div className="text-white text-xl font-bold mb-2">Đã kết nối tất cả!</div>
              <div className="text-white/70 text-sm max-w-md">
                {CONNECTIONS.map(([, , desc], i) => (
                  <div key={i} className="py-1">• {desc}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Clue list (sidebar) */}
        {phase !== 'find' && (
          <div className="mt-4 p-3 bg-black/60 rounded-lg border border-white/10 max-h-32 overflow-y-auto">
            <div className="text-white/70 text-xs mb-2 uppercase tracking-wider">Manh mối đã tìm:</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {clues.filter((c) => c.found).map((clue) => (
                <div key={clue.id} className="text-xs text-white/90 p-1.5 bg-white/5 rounded">
                  <div className="font-semibold">{clue.label}</div>
                  <div className="text-white/60 mt-0.5">{clue.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
