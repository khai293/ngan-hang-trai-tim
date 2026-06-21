'use client';

import { useState, useEffect } from 'react';
import { useGame } from '@/lib/game/store';
import { playSfx, playMusic } from '@/lib/game/audio';

// ===================== CAMERA HACK MINIGAME =====================
// Goal: Connect wires (rotate tiles to form a circuit from battery to camera)

const GRID_SIZE = 4;
type CellType = 'empty' | 'wire-h' | 'wire-v' | 'wire-ne' | 'wire-nw' | 'wire-se' | 'wire-sw' | 'battery' | 'camera';
type Rotation = 0 | 90 | 180 | 270;

interface Cell {
  type: CellType;
  rotation: Rotation;
  fixed?: boolean;
}

const CELL_PATTERNS: Record<CellType, number[]> = {
  // Each pattern is [N, E, S, W] — 1 if connected in that direction
  'empty': [0, 0, 0, 0],
  'wire-h': [0, 1, 0, 1],
  'wire-v': [1, 0, 1, 0],
  'wire-ne': [1, 1, 0, 0],
  'wire-nw': [1, 0, 0, 1],
  'wire-se': [0, 1, 1, 0],
  'wire-sw': [0, 0, 1, 1],
  'battery': [0, 1, 0, 0], // connects east
  'camera': [0, 0, 0, 1], // connects west
};

function rotatePattern(pattern: number[], rotation: Rotation): number[] {
  const r = rotation / 90;
  const result = [...pattern];
  for (let i = 0; i < r; i++) {
    const last = result.pop()!;
    result.unshift(last);
  }
  return result;
}

function generateLevel(): Cell[][] {
  // Fixed start (battery) on left, end (camera) on right
  const grid: Cell[][] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    const row: Cell[] = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      const types: CellType[] = ['wire-h', 'wire-v', 'wire-ne', 'wire-nw', 'wire-se', 'wire-sw'];
      const type = types[Math.floor(Math.random() * types.length)];
      const rotation = [0, 90, 180, 270][Math.floor(Math.random() * 4)] as Rotation;
      row.push({ type, rotation });
    }
    grid.push(row);
  }
  // Place battery at (0, 1) and camera at (3, 2)
  grid[1][0] = { type: 'battery', rotation: 0, fixed: true };
  grid[2][3] = { type: 'camera', rotation: 0, fixed: true };
  return grid;
}

export function CameraHack() {
  const completeMinigame = useGame((s) => s.completeMinigame);
  const startDialogue = useGame((s) => s.startDialogue);
  const [grid, setGrid] = useState<Cell[][]>(generateLevel);
  const [moves, setMoves] = useState(0);
  const [connected, setConnected] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    playMusic('stealth');
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setFailed(true);
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const checkConnection = (gridToCheck: Cell[][]) => {
    // BFS from battery to camera
    const start = { x: 0, y: 1 };
    const visited = new Set<string>();
    const queue: Array<{ x: number; y: number; fromDir?: number }> = [{ ...start, fromDir: 1 }]; // came from east
    visited.add(`${start.x},${start.y}`);

    while (queue.length > 0) {
      const { x, y, fromDir } = queue.shift()!;
      const cell = gridToCheck[y][x];
      const pattern = rotatePattern(CELL_PATTERNS[cell.type], cell.rotation);

      // Check if this cell connects back to where we came from
      if (fromDir !== undefined && pattern[fromDir] !== 1) continue;

      // If this is camera, we won!
      if (cell.type === 'camera') {
        setConnected(true);
        playSfx('success');
        setTimeout(() => {
          completeMinigame('success');
          startDialogue('camera_hack_success');
        }, 1500);
        return;
      }

      // Try to extend to neighbors
      const dirs = [
        { dx: 0, dy: -1, dir: 0, opposite: 2 }, // N
        { dx: 1, dy: 0, dir: 1, opposite: 3 },  // E
        { dx: 0, dy: 1, dir: 2, opposite: 0 },  // S
        { dx: -1, dy: 0, dir: 3, opposite: 1 }, // W
      ];

      for (const { dx, dy, dir, opposite } of dirs) {
        if (pattern[dir] !== 1) continue;
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= GRID_SIZE || ny < 0 || ny >= GRID_SIZE) continue;
        const key = `${nx},${ny}`;
        if (visited.has(key)) continue;
        visited.add(key);
        queue.push({ x: nx, y: ny, fromDir: opposite });
      }
    }
  };

  // Check connectivity on mount only (initial state may already be solved)
  useEffect(() => {
    // no-op: check is triggered by user interaction via rotateCell
  }, []);

  const rotateCell = (x: number, y: number) => {
    if (failed || connected) return;
    const cell = grid[y][x];
    if (cell.fixed) return;
    playSfx('click');
    const newGrid = grid.map((row) => row.map((c) => ({ ...c })));
    newGrid[y][x].rotation = ((newGrid[y][x].rotation + 90) % 360) as Rotation;
    setGrid(newGrid);
    setMoves((m) => m + 1);
    // Check connection on the new grid (after state update is enqueued, but we use newGrid directly)
    setTimeout(() => checkConnection(newGrid), 0);
  };

  const handleRetry = () => {
    playSfx('click');
    setGrid(generateLevel());
    setMoves(0);
    setConnected(false);
    setTimeLeft(60);
    setFailed(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1e 100%)' }}
    >
      <div className="max-w-2xl w-full">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-red-400 mb-2">⚡ HACK CAMERA</h2>
          <p className="text-white/70 text-sm">
            Xoay các ô dây điện để kết nối pin (⚡) tới camera (📷)
          </p>
        </div>

        {/* Stats bar */}
        <div className="flex justify-between items-center mb-4 px-4 py-2 bg-black/60 rounded-lg border border-white/10">
          <div className="text-white text-sm">
            <span className="text-white/60">Thời gian:</span>{' '}
            <span className={`font-bold ${timeLeft < 10 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
              {timeLeft}s
            </span>
          </div>
          <div className="text-white text-sm">
            <span className="text-white/60">Số lần xoay:</span>{' '}
            <span className="font-bold text-cyan-400">{moves}</span>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            connected ? 'bg-green-500 text-white' : 'bg-yellow-500/30 text-yellow-300'
          }`}>
            {connected ? '✓ ĐÃ KẾT NỐI' : '⏳ ĐANG KẾT NỐI...'}
          </div>
        </div>

        {/* Grid */}
        <div
          className="grid gap-1 p-4 bg-black/60 rounded-lg border border-white/10 mx-auto"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            maxWidth: '500px',
            aspectRatio: '1',
          }}
        >
          {grid.map((row, y) =>
            row.map((cell, x) => (
              <button
                key={`${x},${y}`}
                onClick={() => rotateCell(x, y)}
                disabled={cell.fixed || connected || failed}
                className={`relative rounded border-2 transition-all ${
                  cell.fixed
                    ? 'cursor-default'
                    : 'hover:border-cyan-400 cursor-pointer hover:scale-105'
                }`}
                style={{
                  background: cell.type === 'battery'
                    ? '#fbbf24'
                    : cell.type === 'camera'
                    ? '#3b82f6'
                    : '#1f2937',
                  borderColor: cell.fixed ? '#fff' : '#374151',
                }}
              >
                <CellVisual type={cell.type} rotation={cell.rotation} />
              </button>
            ))
          )}
        </div>

        {/* Instructions */}
        <div className="mt-4 text-center text-white/60 text-xs">
          Click vào ô để xoay 90°. Pin → Camera.
        </div>

        {/* Failure modal */}
        {failed && !connected && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-center">
            <div className="text-red-300 font-bold mb-2">⏰ Hết thời gian!</div>
            <button
              onClick={handleRetry}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Thử lại
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CellVisual({ type, rotation }: { type: CellType; rotation: Rotation }) {
  if (type === 'battery') {
    return (
      <div className="absolute inset-0 flex items-center justify-center text-2xl">⚡</div>
    );
  }
  if (type === 'camera') {
    return (
      <div className="absolute inset-0 flex items-center justify-center text-2xl">📷</div>
    );
  }

  // Render wire as SVG that rotates
  const pattern = rotatePattern(CELL_PATTERNS[type], rotation);
  const [n, e, s, w] = pattern;

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
      {/* Background */}
      <rect width="100" height="100" fill="#0f172a" />
      {/* Center */}
      <circle cx="50" cy="50" r="6" fill={n || e || s || w ? '#22d3ee' : '#475569'} />
      {/* Lines to directions */}
      {n && <rect x="46" y="0" width="8" height="50" fill="#22d3ee" />}
      {e && <rect x="50" y="46" width="50" height="8" fill="#22d3ee" />}
      {s && <rect x="46" y="50" width="8" height="50" fill="#22d3ee" />}
      {w && <rect x="0" y="46" width="50" height="8" fill="#22d3ee" />}
    </svg>
  );
}
