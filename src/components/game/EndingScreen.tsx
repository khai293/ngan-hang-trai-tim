'use client';

import { useGame } from '@/lib/game/store';
import { playMusic, playSfx } from '@/lib/game/audio';
import { CharacterPortrait } from './CharacterPortrait';
import { EndingType } from '@/lib/game/types';

const ENDING_INFO: Record<EndingType, {
  title: string;
  subtitle: string;
  description: string;
  color: string;
  bg: string;
  portrait?: 'hana' | 'yuki';
  expression?: any;
}> = {
  true: {
    title: 'TRUE ENDING',
    subtitle: 'Vụ Cướp Trái Tim',
    description: 'Hana chấp nhận tình cảm của Yuki. Hai trái tim — đã chờ đợi suốt mười năm — cuối cùng tìm thấy nhau. Két sắt mở ra không phải tiền bạc, mà là kỷ niệm. Có những vụ cướp không lấy đi — mà trao trả.',
    color: '#ec407a',
    bg: 'linear-gradient(135deg, #4a148c 0%, #ec407a 50%, #ffd54f 100%)',
    portrait: 'yuki',
    expression: 'happy',
  },
  friend: {
    title: 'FRIEND ENDING',
    subtitle: 'Bắt Đầu Lại',
    description: 'Hana cần thời gian. Yuki chấp nhận. Họ bắt đầu lại — lần này không bí mật, không vở kịch. Có thể tình bạn ấy sẽ thành tình yêu. Có thể không. Nhưng họ có thời gian — và sự thật.',
    color: '#42a5f5',
    bg: 'linear-gradient(135deg, #1565c0 0%, #42a5f5 50%, #90caf9 100%)',
    portrait: 'yuki',
    expression: 'happy',
  },
  secret: {
    title: 'SECRET ENDING',
    subtitle: 'Người Quan Sát',
    description: 'Hana đã biết từ đầu — Mei say rượu đã kể hết. Nhưng cô chọn chơi cùng Yuki — để chứng kiến tình yêu của anh bằng chính mắt mình. Đôi khi, cách tốt nhất để tin — là cho người khác cơ hội chứng minh.',
    color: '#9c27b0',
    bg: 'linear-gradient(135deg, #4a148c 0%, #9c27b0 50%, #ce93d8 100%)',
    portrait: 'hana',
    expression: 'happy',
  },
  comedy: {
    title: 'COMEDY ENDING',
    subtitle: 'Cuộc Hẹn Hò Đầu Tiên',
    description: 'Hana hoảng loạn và gọi cảnh sát ngay trước màn tỏ tình. Yuki bị bắt — dù liên tục giải thích anh là chủ ngân hàng. Cuộc hẹn hò đầu tiên của họ: tại đồn cảnh sát. Có lẽ, đó không phải kết thúc tồi.',
    color: '#ffb74d',
    bg: 'linear-gradient(135deg, #e65100 0%, #ffb74d 50%, #fff176 100%)',
    portrait: 'yuki',
    expression: 'confused',
  },
  bad: {
    title: 'BAD ENDING',
    subtitle: 'Cánh Cửa Đóng',
    description: 'Hana rời đi. Yuki đứng một mình giữa căn phòng két sắt — giữa những bó hoa hồng đã sấy khô và những bức thư không bao giờ được đọc. Có những tình yêu — đến quá muộn, nói quá ít, và mất đi mãi mãi.',
    color: '#616161',
    bg: 'linear-gradient(135deg, #212121 0%, #424242 50%, #757575 100%)',
    portrait: 'yuki',
    expression: 'sad',
  },
};

export function EndingScreen() {
  const endingType = useGame((s) => s.endingType);
  const trust = useGame((s) => s.trust);
  const heart = useGame((s) => s.heart);
  const mystery = useGame((s) => s.mystery);
  const resetGame = useGame((s) => s.resetGame);
  const setScene = useGame((s) => s.setScene);

  if (!endingType) {
    // Show "credits" version (from title screen)
    return (
      <div
        className="fixed inset-0 flex items-center justify-center p-4 text-center"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #0a0a1e 100%)' }}
      >
        <div className="max-w-md">
          <h1
            className="text-5xl font-bold mb-4"
            style={{
              background: 'linear-gradient(135deg, #ec407a, #5c6bc0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            NGÂN HÀNG TRÁI TIM
          </h1>
          <div className="text-white/70 mb-6">
            Bank of Love — một trải nghiệm Visual Novel + Romance Mystery
          </div>
          <div className="text-white/50 text-sm mb-8">
            Cảm ơn bạn đã chơi. Hãy bắt đầu hành trình của riêng mình.
          </div>
          <button
            onClick={() => {
              playSfx('click');
              resetGame();
              setScene('title');
            }}
            className="px-8 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  const info = ENDING_INFO[endingType];

  return (
    <div
      className="fixed inset-0 overflow-hidden flex flex-col items-center justify-center p-4"
      style={{ background: info.bg }}
    >
      {/* Petals/sparkles background */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${(i * 13) % 100}%`,
            top: '-20px',
            opacity: 0.6,
            animation: `petalFall ${8 + (i % 5) * 2}s linear ${i * 0.3}s infinite`,
            fontSize: `${8 + (i % 4) * 4}px`,
            color: endingType === 'bad' ? '#9e9e9e' : '#fff',
          }}
        >
          {endingType === 'true' ? '✿' : endingType === 'comedy' ? '★' : '✦'}
        </div>
      ))}

      {/* Dark vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Character portrait */}
      {info.portrait && (
        <div className="relative z-10 mb-2" style={{ animation: 'fadeInUp 1.2s ease-out 0.3s both' }}>
          <CharacterPortrait
            character={info.portrait}
            expression={info.expression}
            size={300}
            animate
          />
        </div>
      )}

      {/* Title */}
      <div
        className="relative z-10 text-center max-w-2xl"
        style={{ animation: 'fadeInUp 1.2s ease-out 0.6s both' }}
      >
        <div
          className="text-xs tracking-[0.5em] uppercase font-light mb-2"
          style={{ color: info.color, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
        >
          {info.title}
        </div>
        <h1
          className="text-4xl md:text-6xl font-bold mb-6"
          style={{
            color: 'white',
            textShadow: '2px 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          {info.subtitle}
        </h1>
        <p
          className="text-white/90 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto"
          style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
        >
          {info.description}
        </p>

        {/* Stats summary */}
        <div className="flex justify-center gap-4 mb-8">
          <Stat label="Tin Tưởng" value={trust} color="#4caf50" />
          <Stat label="Tình Cảm" value={heart} color="#ec407a" />
          <Stat label="Nghi Ngờ" value={mystery} color="#ff9800" />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => {
              playSfx('click');
              resetGame();
              setScene('title');
              setTimeout(() => playMusic('romantic'), 500);
            }}
            className="px-8 py-3 rounded-lg font-semibold text-white transition-all hover:scale-105"
            style={{
              background: info.color,
              boxShadow: `0 4px 20px ${info.color}80`,
            }}
          >
            Chơi lại
          </button>
          <button
            onClick={() => {
              playSfx('click');
              setScene('title');
            }}
            className="px-8 py-3 rounded-lg font-semibold text-white/80 bg-white/10 hover:bg-white/20 transition-all"
          >
            Về trang chủ
          </button>
        </div>

        <div className="mt-8 text-white/50 text-xs italic">
          ✦ Cảm ơn bạn đã chơi NGÂN HÀNG TRÁI TIM ✦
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

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div
      className="px-4 py-2 rounded-lg backdrop-blur-sm"
      style={{ background: 'rgba(0,0,0,0.4)' }}
    >
      <div className="text-white/60 text-xs uppercase tracking-wider">{label}</div>
      <div className="text-2xl font-bold" style={{ color }}>
        {value}
      </div>
    </div>
  );
}
