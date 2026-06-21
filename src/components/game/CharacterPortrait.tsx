'use client';

import { CharacterId, Expression } from '@/lib/game/types';

// ===================== ANIME CHARACTER PORTRAIT =====================
// SVG-based anime-style portraits with 6+ expressions
// Pixel-art inspired but cleaner for high-quality visual novel scenes

interface PortraitProps {
  character: CharacterId;
  expression: Expression;
  size?: number;
  animate?: boolean;
}

export function CharacterPortrait({
  character,
  expression,
  size = 400,
  animate = true,
}: PortraitProps) {
  if (character === 'narrator') {
    return null;
  }
  if (character === 'stranger') {
    return <SilhouettePortrait size={size} />;
  }
  if (character === 'guard') {
    return <GuardPortrait size={size} expression={expression} />;
  }
  if (character === 'mei') {
    return <MeiPortrait size={size} expression={expression} />;
  }
  if (character === 'hana') {
    return <HanaPortrait size={size} expression={expression} animate={animate} />;
  }
  if (character === 'yuki') {
    return <YukiPortrait size={size} expression={expression} animate={animate} />;
  }
  return null;
}

// ===================== HANA =====================
// Female lead — long pink-ish hair, warm amber eyes, casual outfit

function HanaPortrait({
  size,
  expression,
  animate,
}: {
  size: number;
  expression: Expression;
  animate: boolean;
}) {
  return (
    <svg
      viewBox="0 0 400 500"
      width={size}
      height={size * 1.25}
      style={{
        filter: 'drop-shadow(0 0 20px rgba(236, 64, 122, 0.4))',
        animation: animate ? 'portraitFloat 4s ease-in-out infinite' : undefined,
      }}
    >
      <defs>
        <linearGradient id="hanaHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ec407a" />
          <stop offset="50%" stopColor="#d81b60" />
          <stop offset="100%" stopColor="#ad1457" />
        </linearGradient>
        <linearGradient id="hanaSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4d6" />
          <stop offset="100%" stopColor="#ffd4c2" />
        </linearGradient>
        <linearGradient id="hanaShirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7e57c2" />
          <stop offset="100%" stopColor="#5e35b1" />
        </linearGradient>
      </defs>

      {/* Background glow */}
      <ellipse cx="200" cy="220" rx="180" ry="220" fill="url(#hanaHair)" opacity="0.05" />

      {/* Hair back */}
      <path
        d="M 90 150 Q 90 70 200 60 Q 310 70 310 150 L 320 380 Q 320 420 280 420 L 120 420 Q 80 420 80 380 Z"
        fill="url(#hanaHair)"
      />

      {/* Neck */}
      <rect x="175" y="290" width="50" height="60" fill="url(#hanaSkin)" />

      {/* Body / shirt */}
      <path
        d="M 130 350 Q 130 330 175 325 L 225 325 Q 270 330 270 350 L 290 500 L 110 500 Z"
        fill="url(#hanaShirt)"
      />
      {/* Shirt collar */}
      <path d="M 175 325 L 200 360 L 225 325 Z" fill="#ede7f6" />

      {/* Face */}
      <ellipse cx="200" cy="220" rx="80" ry="90" fill="url(#hanaSkin)" />

      {/* Hair front */}
      <path
        d="M 110 170 Q 110 100 200 95 Q 290 100 290 170 L 280 200 Q 250 170 220 175 L 200 195 L 180 175 Q 150 170 120 200 Z"
        fill="url(#hanaHair)"
      />
      {/* Side hair strands */}
      <path
        d="M 110 170 Q 100 220 110 280 L 130 270 Q 125 220 130 180 Z"
        fill="url(#hanaHair)"
      />
      <path
        d="M 290 170 Q 300 220 290 280 L 270 270 Q 275 220 270 180 Z"
        fill="url(#hanaHair)"
      />

      {/* Eyes */}
      {expression === 'happy' || expression === 'shy' ? (
        <>
          <path d="M 150 220 Q 165 215 180 220" stroke="#3e2723" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 220 220 Q 235 215 250 220" stroke="#3e2723" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Left eye */}
          <ellipse cx="165" cy="225" rx="14" ry={expression === 'sad' || expression === 'worried' ? 10 : 16} fill="#fff" stroke="#3e2723" strokeWidth="1.5" />
          <circle cx="165" cy="226" r="9" fill="#ff8a65" />
          <circle cx="165" cy="227" r="5" fill="#3e2723" />
          <circle cx="167" cy="223" r="2" fill="#fff" />
          {/* Right eye */}
          <ellipse cx="235" cy="225" rx="14" ry={expression === 'sad' || expression === 'worried' ? 10 : 16} fill="#fff" stroke="#3e2723" strokeWidth="1.5" />
          <circle cx="235" cy="226" r="9" fill="#ff8a65" />
          <circle cx="235" cy="227" r="5" fill="#3e2723" />
          <circle cx="237" cy="223" r="2" fill="#fff" />
        </>
      )}

      {/* Eyebrows */}
      {expression === 'worried' && (
        <>
          <path d="M 145 200 Q 165 195 180 205" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 220 205 Q 235 195 255 200" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {expression === 'surprised' && (
        <>
          <path d="M 145 195 L 180 200" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 220 200 L 255 195" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {expression === 'sad' && (
        <>
          <path d="M 145 205 Q 165 210 180 205" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 220 205 Q 235 210 255 205" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {(expression === 'normal' || expression === 'confused' || expression === 'shy' || expression === 'happy') && (
        <>
          <path d="M 145 200 Q 165 197 180 200" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 220 200 Q 235 197 255 200" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Nose */}
      <path d="M 200 240 Q 200 250 198 255" stroke="#d4a373" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Mouth */}
      {expression === 'happy' && (
        <path d="M 180 275 Q 200 295 220 275" stroke="#c2185b" strokeWidth="3" fill="#ff5252" strokeLinecap="round" />
      )}
      {expression === 'shy' && (
        <path d="M 185 278 Q 200 285 215 278" stroke="#c2185b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'normal' && (
        <path d="M 188 278 L 212 278" stroke="#c2185b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'confused' && (
        <path d="M 185 280 Q 195 283 200 280 Q 210 277 215 280" stroke="#c2185b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'worried' && (
        <path d="M 188 282 Q 200 275 212 282" stroke="#c2185b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'sad' && (
        <path d="M 188 285 Q 200 278 212 285" stroke="#c2185b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'surprised' && (
        <ellipse cx="200" cy="282" rx="8" ry="10" fill="#c2185b" stroke="#880e4f" strokeWidth="1" />
      )}

      {/* Blush for shy/happy */}
      {(expression === 'shy' || expression === 'happy') && (
        <>
          <ellipse cx="150" cy="260" rx="12" ry="6" fill="#ff8a80" opacity="0.6" />
          <ellipse cx="250" cy="260" rx="12" ry="6" fill="#ff8a80" opacity="0.6" />
        </>
      )}

      {/* Hair accessory - small star */}
      <path
        d="M 130 130 L 134 138 L 142 139 L 136 145 L 138 153 L 130 149 L 122 153 L 124 145 L 118 139 L 126 138 Z"
        fill="#ffd54f"
        stroke="#ff8f00"
        strokeWidth="0.5"
      />
    </svg>
  );
}

// ===================== YUKI =====================
// Male lead — black hair, blue eyes, dark coat

function YukiPortrait({
  size,
  expression,
  animate,
}: {
  size: number;
  expression: Expression;
  animate: boolean;
}) {
  return (
    <svg
      viewBox="0 0 400 500"
      width={size}
      height={size * 1.25}
      style={{
        filter: 'drop-shadow(0 0 20px rgba(92, 107, 192, 0.4))',
        animation: animate ? 'portraitFloat 4s ease-in-out infinite' : undefined,
      }}
    >
      <defs>
        <linearGradient id="yukiHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#263238" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id="yukiSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3e0" />
          <stop offset="100%" stopColor="#ffe0b2" />
        </linearGradient>
        <linearGradient id="yukiCoat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a237e" />
          <stop offset="100%" stopColor="#0d1342" />
        </linearGradient>
      </defs>

      {/* Background glow */}
      <ellipse cx="200" cy="220" rx="180" ry="220" fill="url(#yukiHair)" opacity="0.05" />

      {/* Hair back */}
      <path
        d="M 100 160 Q 100 90 200 80 Q 300 90 300 160 L 310 350 Q 310 390 280 400 L 120 400 Q 90 390 90 350 Z"
        fill="url(#yukiHair)"
      />

      {/* Neck */}
      <rect x="175" y="290" width="50" height="60" fill="url(#yukiSkin)" />

      {/* Body / coat */}
      <path
        d="M 120 350 Q 120 330 175 325 L 225 325 Q 280 330 280 350 L 310 500 L 90 500 Z"
        fill="url(#yukiCoat)"
      />
      {/* Coat collar */}
      <path d="M 170 325 L 200 380 L 230 325 L 230 360 L 200 395 L 170 360 Z" fill="#0a0e2e" />
      {/* Silver chain */}
      <path d="M 175 350 Q 200 365 225 350" stroke="#bdbdbd" strokeWidth="1.5" fill="none" />

      {/* Face */}
      <ellipse cx="200" cy="220" rx="78" ry="88" fill="url(#yukiSkin)" />

      {/* Hair front - swept bangs */}
      <path
        d="M 115 165 Q 115 95 200 90 Q 285 95 285 165 L 285 195 Q 270 165 245 175 L 220 195 L 195 180 Q 175 165 145 195 L 130 175 Q 120 175 115 195 Z"
        fill="url(#yukiHair)"
      />
      {/* Side hair */}
      <path
        d="M 115 165 Q 105 230 120 290 L 140 280 Q 130 230 135 180 Z"
        fill="url(#yukiHair)"
      />
      <path
        d="M 285 165 Q 295 230 280 290 L 260 280 Q 270 230 265 180 Z"
        fill="url(#yukiHair)"
      />

      {/* Eyes - blue, sharp */}
      {expression === 'happy' || expression === 'shy' ? (
        <>
          <path d="M 150 225 Q 165 218 180 225" stroke="#1a237e" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 220 225 Q 235 218 250 225" stroke="#1a237e" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Left eye */}
          <ellipse cx="165" cy="227" rx="15" ry={expression === 'sad' || expression === 'worried' ? 10 : 17} fill="#fff" stroke="#1a237e" strokeWidth="1.5" />
          <circle cx="165" cy="228" r="10" fill="#5c6bc0" />
          <circle cx="165" cy="229" r="6" fill="#1a237e" />
          <circle cx="167" cy="225" r="2.5" fill="#fff" />
          {/* Right eye */}
          <ellipse cx="235" cy="227" rx="15" ry={expression === 'sad' || expression === 'worried' ? 10 : 17} fill="#fff" stroke="#1a237e" strokeWidth="1.5" />
          <circle cx="235" cy="228" r="10" fill="#5c6bc0" />
          <circle cx="235" cy="229" r="6" fill="#1a237e" />
          <circle cx="237" cy="225" r="2.5" fill="#fff" />
        </>
      )}

      {/* Eyebrows - sharper for men */}
      {expression === 'worried' && (
        <>
          <path d="M 145 200 L 180 208" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 220 208 L 255 200" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {expression === 'surprised' && (
        <>
          <path d="M 145 195 L 180 200" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 220 200 L 255 195" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {expression === 'sad' && (
        <>
          <path d="M 145 205 Q 165 210 180 207" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 220 207 Q 235 210 255 205" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {expression === 'confused' && (
        <>
          <path d="M 145 200 Q 160 195 180 205" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 220 200 L 255 200" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {(expression === 'normal' || expression === 'happy' || expression === 'shy') && (
        <>
          <path d="M 145 200 L 180 203" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 220 203 L 255 200" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Nose - more defined for male */}
      <path d="M 200 240 Q 200 252 197 258 L 200 260" stroke="#a1887f" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Mouth */}
      {expression === 'happy' && (
        <path d="M 180 278 Q 200 295 220 278" stroke="#5d4037" strokeWidth="3" fill="#ef5350" strokeLinecap="round" />
      )}
      {expression === 'shy' && (
        <path d="M 185 280 Q 200 285 215 280" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'normal' && (
        <path d="M 185 280 L 215 280" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'confused' && (
        <path d="M 185 282 Q 195 279 200 282 Q 205 285 215 282" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'worried' && (
        <path d="M 188 283 Q 200 278 212 283" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'sad' && (
        <path d="M 185 287 Q 200 280 215 287" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === 'surprised' && (
        <ellipse cx="200" cy="283" rx="8" ry="10" fill="#5d4037" />
      )}

      {/* Light blush for shy */}
      {expression === 'shy' && (
        <>
          <ellipse cx="150" cy="258" rx="10" ry="5" fill="#ff8a80" opacity="0.4" />
          <ellipse cx="250" cy="258" rx="10" ry="5" fill="#ff8a80" opacity="0.4" />
        </>
      )}
    </svg>
  );
}

// ===================== MEI =====================
// Female friend — short orange hair, green eyes

function MeiPortrait({ size, expression }: { size: number; expression: Expression }) {
  return (
    <svg viewBox="0 0 400 500" width={size} height={size * 1.25}
      style={{ filter: 'drop-shadow(0 0 15px rgba(255, 183, 77, 0.4))' }}
    >
      <defs>
        <linearGradient id="meiHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb74d" />
          <stop offset="100%" stopColor="#f57c00" />
        </linearGradient>
      </defs>
      {/* Hair */}
      <path d="M 110 150 Q 110 80 200 75 Q 290 80 290 150 L 280 240 Q 250 220 230 225 L 200 200 L 170 225 Q 150 220 120 240 Z" fill="url(#meiHair)" />
      <rect x="175" y="290" width="50" height="60" fill="#ffe4d6" />
      <path d="M 130 350 L 270 350 L 290 500 L 110 500 Z" fill="#43a047" />
      <ellipse cx="200" cy="220" rx="78" ry="88" fill="#ffe4d6" />
      {/* Eyes */}
      <ellipse cx="165" cy="227" rx="14" ry="16" fill="#fff" stroke="#3e2723" strokeWidth="1.5" />
      <circle cx="165" cy="228" r="9" fill="#66bb6a" />
      <circle cx="165" cy="229" r="5" fill="#1b5e20" />
      <ellipse cx="235" cy="227" rx="14" ry="16" fill="#fff" stroke="#3e2723" strokeWidth="1.5" />
      <circle cx="235" cy="228" r="9" fill="#66bb6a" />
      <circle cx="235" cy="229" r="5" fill="#1b5e20" />
      {/* Mouth */}
      <path d="M 180 275 Q 200 290 220 275" stroke="#e91e63" strokeWidth="3" fill="#ef5350" strokeLinecap="round" />
    </svg>
  );
}

// ===================== GUARD =====================

function GuardPortrait({ size, expression }: { size: number; expression: Expression }) {
  return (
    <svg viewBox="0 0 400 500" width={size} height={size * 1.25}>
      <defs>
        <linearGradient id="guardUniform" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#37474f" />
          <stop offset="100%" stopColor="#263238" />
        </linearGradient>
      </defs>
      {/* Hair */}
      <path d="M 120 140 Q 120 80 200 75 Q 280 80 280 140 L 270 200 L 130 200 Z" fill="#3e2723" />
      <rect x="175" y="290" width="50" height="60" fill="#ffe0b2" />
      <path d="M 130 350 L 270 350 L 290 500 L 110 500 Z" fill="url(#guardUniform)" />
      <rect x="195" y="350" width="10" height="40" fill="#ffd54f" />
      <ellipse cx="200" cy="220" rx="78" ry="88" fill="#ffe0b2" />
      {/* Cap */}
      <path d="M 120 140 L 280 140 L 270 175 L 130 175 Z" fill="#263238" />
      <rect x="180" y="135" width="40" height="15" fill="#37474f" />
      {/* Eyes */}
      <ellipse cx="165" cy="225" rx="14" ry="10" fill="#fff" stroke="#3e2723" strokeWidth="1.5" />
      <circle cx="165" cy="226" r="6" fill="#3e2723" />
      <ellipse cx="235" cy="225" rx="14" ry="10" fill="#fff" stroke="#3e2723" strokeWidth="1.5" />
      <circle cx="235" cy="226" r="6" fill="#3e2723" />
      {/* Mouth - serious */}
      <path d="M 180 280 L 220 280" stroke="#3e2723" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// ===================== SILHOUETTE (for strangers) =====================

function SilhouettePortrait({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 400 500" width={size} height={size * 1.25}>
      <defs>
        <linearGradient id="silG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#546e7a" />
          <stop offset="100%" stopColor="#37474f" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="220" rx="80" ry="90" fill="url(#silG)" />
      <path d="M 110 350 L 290 350 L 320 500 L 80 500 Z" fill="url(#silG)" />
      <path d="M 120 140 Q 120 80 200 75 Q 280 80 280 140 L 270 200 L 130 200 Z" fill="url(#silG)" />
    </svg>
  );
}
