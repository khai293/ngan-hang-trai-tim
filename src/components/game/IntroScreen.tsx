'use client';

import { useGame } from '@/lib/game/store';
import { CharacterPortrait } from './CharacterPortrait';

export function IntroScreen() {
  const startDialogue = useGame((s) => s.startDialogue);

  const handleStart = () => {
    startDialogue('intro_1');
  };

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1e 100%)',
      }}
    >
      {/* Animated city */}
      <div className="absolute inset-0 opacity-40">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Stars */}
          {Array.from({ length: 100 }).map((_, i) => {
            const x = (i * 37) % 1200;
            const y = (i * 23) % 400;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={Math.random() * 1.5}
                fill="#fff"
                opacity={Math.random() * 0.8 + 0.2}
              >
                <animate
                  attributeName="opacity"
                  values="0.2;1;0.2"
                  dur={`${2 + Math.random() * 4}s`}
                  repeatCount="indefinite"
                  begin={`${Math.random() * 3}s`}
                />
              </circle>
            );
          })}
          {/* Moon */}
          <circle cx="900" cy="120" r="60" fill="#ffe4d6" opacity="0.9" />
          <circle cx="900" cy="120" r="60" fill="#ffd54f" opacity="0.4" />
          {/* City silhouette */}
          <path
            d="M 0 500 L 0 400 L 80 400 L 80 350 L 140 350 L 140 380 L 200 380 L 200 300 L 260 300 L 260 360 L 320 360 L 320 330 L 380 330 L 380 420 L 440 420 L 440 290 L 500 290 L 500 370 L 560 370 L 560 340 L 620 340 L 620 400 L 680 400 L 680 310 L 740 310 L 740 380 L 800 380 L 800 330 L 860 330 L 860 420 L 920 420 L 920 350 L 980 350 L 980 400 L 1040 400 L 1040 370 L 1100 370 L 1100 420 L 1200 420 L 1200 700 L 0 700 Z"
            fill="#0a0a1e"
          />
          {/* Windows */}
          {Array.from({ length: 80 }).map((_, i) => {
            const x = ((i * 73) % 1180) + 20;
            const y = ((i * 41) % 280) + 320;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="3"
                height="3"
                fill="#ffd54f"
                opacity={Math.random() * 0.7 + 0.3}
              >
                <animate
                  attributeName="opacity"
                  values="0.3;0.9;0.3"
                  dur={`${3 + Math.random() * 4}s`}
                  repeatCount="indefinite"
                  begin={`${Math.random() * 3}s`}
                />
              </rect>
            );
          })}
        </svg>
      </div>

      {/* Floating petals */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-pink-300/60"
          style={{
            left: `${(i * 7) % 100}%`,
            top: '-20px',
            fontSize: `${10 + (i % 3) * 6}px`,
            animation: `petalFall ${10 + (i % 4) * 2}s linear ${i * 0.7}s infinite`,
          }}
        >
          ✿
        </div>
      ))}

      {/* Two character silhouettes */}
      <div className="relative z-10 flex items-end justify-center gap-4 mb-8 opacity-90">
        <div style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}>
          <CharacterPortrait character="hana" expression="normal" size={200} animate={false} />
        </div>
        <div style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}>
          <CharacterPortrait character="yuki" expression="normal" size={200} animate={false} />
        </div>
      </div>

      {/* Story intro */}
      <div className="relative z-10 text-center max-w-2xl px-6">
        <div
          className="text-xs tracking-[0.5em] text-pink-300/70 mb-4 uppercase"
          style={{ animation: 'fadeInUp 1s ease-out 0.9s both' }}
        >
          ✦ Chương Mở Đầu ✦
        </div>
        <h1
          className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight"
          style={{ animation: 'fadeInUp 1s ease-out 1s both' }}
        >
          Thành phố Neon晚 — nơi ánh đèn<br />không bao giờ tắt...
        </h1>
        <p
          className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto"
          style={{ animation: 'fadeInUp 1s ease-out 1.2s both' }}
        >
          Một nhà báo trẻ. Một chàng trai bí ẩn. Một ngân hàng — không phải để cướp tiền, mà để cướp trái tim.
          Bạn sẽ vào vai Hana, trong câu chuyện mà mọi thứ không như vẻ ngoài...
        </p>

        <button
          onClick={handleStart}
          className="px-12 py-4 rounded-lg font-bold text-white text-lg transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #ec407a, #ad1457)',
            boxShadow: '0 4px 20px rgba(236,64,122,0.5)',
            animation: 'fadeInUp 1s ease-out 1.4s both',
          }}
        >
          Bắt đầu câu chuyện →
        </button>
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
