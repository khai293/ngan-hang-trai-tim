'use client';

import { useGame } from '@/lib/game/store';
import { playMusic, initAudio, playSfx } from '@/lib/game/audio';

export function TitleScreen() {
  const setScene = useGame((s) => s.setScene);
  const resetGame = useGame((s) => s.resetGame);
  const chapter = useGame((s) => s.chapter);

  const handleStart = (continueGame: boolean) => {
    initAudio();
    playSfx('click');
    playMusic('romantic');
    if (!continueGame) {
      resetGame();
      setScene('intro');
    } else {
      // Continue from saved state
      if (chapter > 0) {
        setScene('map');
      } else {
        setScene('intro');
      }
    }
  };

  return (
    <div
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at top, #1a1a2e 0%, #16213e 40%, #0f0f1e 100%)',
      }}
    >
      {/* Animated city silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 opacity-30">
        <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M 0 300 L 0 200 L 80 200 L 80 150 L 140 150 L 140 180 L 200 180 L 200 100 L 260 100 L 260 160 L 320 160 L 320 130 L 380 130 L 380 220 L 440 220 L 440 90 L 500 90 L 500 170 L 560 170 L 560 140 L 620 140 L 620 200 L 680 200 L 680 110 L 740 110 L 740 180 L 800 180 L 800 130 L 860 130 L 860 220 L 920 220 L 920 150 L 980 150 L 980 200 L 1040 200 L 1040 170 L 1100 170 L 1100 220 L 1200 220 L 1200 300 Z"
            fill="#0a0a1e"
          />
          {/* Windows */}
          {Array.from({ length: 50 }).map((_, i) => {
            const x = (i * 73) % 1180 + 20;
            const y = (i * 41) % 200 + 110;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="4"
                height="4"
                fill="#ffd54f"
                opacity={Math.random() * 0.8 + 0.2}
              >
                <animate
                  attributeName="opacity"
                  values="0.2;0.9;0.2"
                  dur={`${3 + Math.random() * 5}s`}
                  repeatCount="indefinite"
                  begin={`${Math.random() * 3}s`}
                />
              </rect>
            );
          })}
        </svg>
      </div>

      {/* Floating petals */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-pink-400 opacity-60"
          style={{
            left: `${(i * 5.3) % 100}%`,
            top: '-20px',
            fontSize: `${10 + (i % 3) * 6}px`,
            animation: `petalFall ${8 + (i % 5) * 2}s linear ${i * 0.5}s infinite`,
          }}
        >
          ✿
        </div>
      ))}

      {/* Main title */}
      <div className="relative z-10 text-center px-4">
        <div
          className="text-xs tracking-[0.5em] text-pink-300/70 mb-4 uppercase font-light"
          style={{ animation: 'fadeInUp 1s ease-out' }}
        >
          Visual Novel · Romance Mystery
        </div>
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-2 tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #ec407a 0%, #ffd54f 50%, #5c6bc0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px rgba(236, 64, 122, 0.5))',
            animation: 'fadeInUp 1.2s ease-out 0.2s both',
          }}
        >
          NGÂN HÀNG
        </h1>
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #5c6bc0 0%, #ffd54f 50%, #ec407a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px rgba(92, 107, 192, 0.5))',
            animation: 'fadeInUp 1.2s ease-out 0.4s both',
          }}
        >
          TRÁI TIM
        </h1>

        <div
          className="text-sm md:text-base text-pink-200/80 italic mb-12 max-w-md mx-auto"
          style={{ animation: 'fadeInUp 1.2s ease-out 0.6s both' }}
        >
          Bank of Love — Một vụ cướp. Một bí mật. Một tình yêu chờ đợi suốt mười năm.
        </div>

        {/* Buttons */}
        <div
          className="flex flex-col gap-3 max-w-xs mx-auto"
          style={{ animation: 'fadeInUp 1.2s ease-out 0.8s both' }}
        >
          <button
            onClick={() => handleStart(false)}
            className="group relative px-8 py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(236,64,122,0.6)]"
          >
            <span className="relative z-10">▶ Bắt đầu câu chuyện</span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {chapter > 0 && (
            <button
              onClick={() => handleStart(true)}
              className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium rounded-lg hover:bg-white/20 transition-all"
            >
              Tiếp tục (Chương {chapter})
            </button>
          )}

          <button
            onClick={() => {
              playSfx('click');
              setScene('ending');
              useGame.setState({ endingType: 'true' });
            }}
            className="px-8 py-2 text-white/50 text-sm hover:text-white/80 transition-colors"
          >
            Xem credits
          </button>
        </div>

        <div
          className="mt-12 text-xs text-white/40"
          style={{ animation: 'fadeInUp 1.2s ease-out 1s both' }}
        >
          Đề xuất: tai nghe · màn hình rộng · tâm trạng lãng mạn
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes petalFall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
