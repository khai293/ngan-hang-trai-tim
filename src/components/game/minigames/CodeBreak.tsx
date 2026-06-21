'use client';

import { useState, useEffect } from 'react';
import { useGame } from '@/lib/game/store';
import { playSfx, playMusic } from '@/lib/game/audio';

// ===================== CODE BREAK MINIGAME =====================
// 4x4 mini-sudoku with symbols instead of numbers

const SIZE = 4;
const SYMBOLS = ['◆', '★', '●', '▲'];

interface Puzzle {
  solution: number[][];
  initial: (number | null)[][];
}

function isValid(grid: number[][], row: number, col: number, num: number): boolean {
  for (let i = 0; i < SIZE; i++) {
    if (grid[row][i] === num && i !== col) return false;
    if (grid[i][col] === num && i !== row) return false;
  }
  const boxRow = Math.floor(row / 2) * 2;
  const boxCol = Math.floor(col / 2) * 2;
  for (let i = boxRow; i < boxRow + 2; i++) {
    for (let j = boxCol; j < boxCol + 2; j++) {
      if (grid[i][j] === num && (i !== row || j !== col)) return false;
    }
  }
  return true;
}

function solveSudoku(grid: number[][]): boolean {
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      if (grid[row][col] === 0) {
        for (let num = 1; num <= SIZE; num++) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (solveSudoku(grid)) return true;
            grid[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function generatePuzzle(): Puzzle {
  // Start with empty grid, fill diagonal boxes
  const grid: number[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
  // Fill the 2x2 diagonal boxes
  for (let i = 0; i < SIZE; i += 2) {
    const nums = [1, 2, 3, 4].sort(() => Math.random() - 0.5);
    let idx = 0;
    for (let r = i; r < i + 2; r++) {
      for (let c = i; c < i + 2; c++) {
        grid[r][c] = nums[idx++];
      }
    }
  }
  solveSudoku(grid);

  // Remove some cells (5 of 16)
  const initial: (number | null)[][] = grid.map((row) => row.map((n) => n as number | null));
  let removed = 0;
  while (removed < 8) {
    const r = Math.floor(Math.random() * SIZE);
    const c = Math.floor(Math.random() * SIZE);
    if (initial[r][c] !== null) {
      initial[r][c] = null;
      removed++;
    }
  }

  return { solution: grid, initial };
}

export function CodeBreak() {
  const completeMinigame = useGame((s) => s.completeMinigame);
  const startDialogue = useGame((s) => s.startDialogue);
  const [puzzle, setPuzzle] = useState<Puzzle>(generatePuzzle);
  const [grid, setGrid] = useState<(number | null)[][]>(puzzle.initial.map((r) => [...r]));
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);
  const [solved, setSolved] = useState(false);
  const [errors, setErrors] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    playMusic('mystery');
    const timer = setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const checkSolved = (g: (number | null)[][]) => {
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (g[r][c] !== puzzle.solution[r][c]) return false;
      }
    }
    return true;
  };

  const handleCellClick = (r: number, c: number) => {
    if (puzzle.initial[r][c] !== null) return;
    setSelected({ r, c });
    playSfx('beep');
  };

  const handleSymbolClick = (symbolIdx: number) => {
    if (!selected) return;
    if (solved) return;
    const num = symbolIdx + 1;
    const newGrid = grid.map((row) => [...row]);
    newGrid[selected.r][selected.c] = num;
    setGrid(newGrid);

    // Check if wrong
    if (puzzle.solution[selected.r][selected.c] !== num) {
      playSfx('fail');
      setErrors((e) => e + 1);
    } else {
      playSfx('click');
    }

    // Check if solved
    if (checkSolved(newGrid)) {
      setSolved(true);
      playSfx('success');
      setTimeout(() => {
        completeMinigame('success');
        startDialogue('code_break_success');
      }, 1800);
    }

    setSelected(null);
  };

  const handleClear = () => {
    if (!selected) return;
    const newGrid = grid.map((row) => [...row]);
    newGrid[selected.r][selected.c] = null;
    setGrid(newGrid);
    setSelected(null);
    playSfx('click');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1e 100%)' }}
    >
      <div className="max-w-xl w-full">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-amber-400 mb-1">🔐 GIẢI MÃ CỬA</h2>
          <p className="text-white/70 text-sm">
            Sudoku 4×4 — mỗi hàng, cột, và khối 2×2 phải có 4 ký hiệu khác nhau
          </p>
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center mb-4 px-4 py-2 bg-black/60 rounded-lg border border-white/10">
          <div className="text-white text-sm">
            <span className="text-white/60">Lỗi:</span>{' '}
            <span className={`font-bold ${errors > 3 ? 'text-red-400' : 'text-amber-400'}`}>{errors}</span>
          </div>
          <div className="text-white text-sm">
            <span className="text-white/60">Thời gian:</span>{' '}
            <span className={`font-bold ${timeLeft < 20 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
            </span>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            solved ? 'bg-green-500 text-white' : 'bg-amber-500/30 text-amber-300'
          }`}>
            {solved ? '✓ ĐÃ MỞ' : '⏳ ĐANG GIẢI...'}
          </div>
        </div>

        {/* Grid */}
        <div
          className="grid gap-1 mx-auto p-2 bg-black/60 rounded-lg border border-white/10"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
            maxWidth: '400px',
            aspectRatio: '1',
          }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const isInitial = puzzle.initial[r][c] !== null;
              const isSelected = selected?.r === r && selected?.c === c;
              const isCorrect = cell === puzzle.solution[r][c];
              const boxClass =
                (r < 2 && c < 2) || (r >= 2 && c >= 2) ? 'bg-amber-950/30' : 'bg-amber-900/20';

              return (
                <button
                  key={`${r},${c}`}
                  onClick={() => handleCellClick(r, c)}
                  disabled={isInitial || solved}
                  className={`relative rounded text-2xl md:text-3xl font-bold transition-all flex items-center justify-center ${boxClass} ${
                    isInitial
                      ? 'cursor-default text-amber-300'
                      : isSelected
                      ? 'ring-2 ring-cyan-400 scale-105 cursor-pointer'
                      : 'cursor-pointer hover:ring-1 hover:ring-cyan-400/50'
                  } ${
                    cell !== null && !isInitial
                      ? isCorrect
                        ? 'text-cyan-400'
                        : 'text-red-400'
                      : ''
                  }`}
                  style={{
                    border: (r === 1 && c < 2) || (r < 2 && c === 1) || (r === 1 && c >= 2) || (r >= 2 && c === 1)
                      ? '2px solid rgba(255,255,255,0.4)'
                      : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {cell !== null ? SYMBOLS[cell - 1] : ''}
                </button>
              );
            })
          )}
        </div>

        {/* Symbol pad */}
        <div className="flex justify-center gap-3 mt-6">
          {SYMBOLS.map((sym, i) => (
            <button
              key={i}
              onClick={() => handleSymbolClick(i)}
              disabled={!selected || solved}
              className="w-14 h-14 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 text-white text-2xl font-bold disabled:opacity-30 hover:scale-110 transition-all border-2 border-amber-400/50"
            >
              {sym}
            </button>
          ))}
          <button
            onClick={handleClear}
            disabled={!selected || solved}
            className="w-14 h-14 rounded-lg bg-red-500/30 border-2 border-red-500/50 text-white text-xs disabled:opacity-30 hover:bg-red-500/50 transition-all"
          >
            Xóa
          </button>
        </div>

        {/* Legend */}
        <div className="mt-4 text-center text-white/60 text-xs">
          Click ô trống → Chọn ký hiệu. Mỗi ký hiệu 1 lần mỗi hàng/cột/khối.
        </div>
      </div>
    </div>
  );
}
