'use client';

import { useState, useEffect, useRef } from 'react';
import { useGame, CHARACTERS } from '@/lib/game/store';
import { CharacterPortrait } from './CharacterPortrait';
import { getLocation } from '@/lib/game/locations';
import { playSfx, playMusic } from '@/lib/game/audio';
import { Expression } from '@/lib/game/types';

export function DialogueView() {
  const node = useGame((s) => s.getCurrentNode());
  const advanceDialogue = useGame((s) => s.advanceDialogue);
  const makeChoice = useGame((s) => s.makeChoice);
  const location = useGame((s) => s.currentLocation);
  const locationData = getLocation(location);
  const textSpeed = useGame((s) => s.textSpeed);
  const sfxEnabled = useGame((s) => s.sfxEnabled);

  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const typingTimerRef = useRef<any>(null);

  // Music change based on speaker/expression
  useEffect(() => {
    if (!node) return;
    if (node.speaker === 'yuki') {
      if (node.expression === 'sad') playMusic('sad');
      else if (node.expression === 'worried' || node.expression === 'confused') playMusic('mystery');
      else if (node.expression === 'happy' || node.expression === 'shy') playMusic('romantic');
    } else if (node.speaker === 'hana') {
      if (node.expression === 'worried' || node.expression === 'confused') playMusic('mystery');
      else playMusic('romantic');
    } else if (node.speaker === 'narrator') {
      playMusic('mystery');
    }
  }, [node?.id, node?.speaker, node?.expression]);

  // Typewriter effect
  useEffect(() => {
    if (!node) return;
    setDisplayedText('');
    setShowChoices(false);
    setIsTyping(true);

    const text = node.text;
    const speed = textSpeed === 'slow' ? 50 : textSpeed === 'fast' ? 12 : 25;
    let i = 0;

    typingTimerRef.current = setInterval(() => {
      if (i >= text.length) {
        clearInterval(typingTimerRef.current);
        setIsTyping(false);
        if (node.choices) setShowChoices(true);
        return;
      }
      setDisplayedText(text.slice(0, i + 1));
      if (sfxEnabled && i % 3 === 0) {
        playSfx('beep');
      }
      i++;
    }, speed);

    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, [node?.id, textSpeed, sfxEnabled]);

  if (!node) return null;

  const handleClick = () => {
    if (isTyping) {
      // Skip typing
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      setDisplayedText(node.text);
      setIsTyping(false);
      if (node.choices) setShowChoices(true);
      return;
    }
    if (node.choices) return; // Wait for choice
    if (sfxEnabled) playSfx('click');
    advanceDialogue();
  };

  const handleChoice = (nextId: string) => {
    if (sfxEnabled) playSfx('click');
    makeChoice(nextId);
  };

  const speaker = CHARACTERS[node.speaker];
  const isNarrator = node.speaker === 'narrator';
  const isHana = node.speaker === 'hana';
  const isYuki = node.speaker === 'yuki';

  return (
    <div
      className="fixed inset-0 overflow-hidden cursor-pointer select-none"
      onClick={handleClick}
      style={{
        background: locationData?.bg || 'linear-gradient(135deg, #1a1a2e 0%, #0f0f1e 100%)',
      }}
    >
      {/* Animated background overlay for mood */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            node.expression === 'sad'
              ? 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)'
              : node.expression === 'worried' || node.expression === 'confused'
              ? 'radial-gradient(ellipse at top, rgba(63, 81, 181, 0.3) 0%, transparent 70%)'
              : node.expression === 'happy' || node.expression === 'shy'
              ? 'radial-gradient(ellipse at bottom, rgba(255, 138, 101, 0.2) 0%, transparent 70%)'
              : 'transparent',
        }}
      />

      {/* Floor / ground line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${locationData?.accent || '#37474f'}40, transparent)`,
        }}
      />

      {/* Characters positioned in scene */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
        <div className="relative w-full h-full max-w-7xl mx-auto flex items-end justify-between px-4 md:px-12 pb-[180px] md:pb-[200px] pointer-events-none">
          {/* Right character (Yuki or other) */}
          {!isYuki && !isNarrator && (
            <div className="hidden md:block w-1/4" />
          )}
          {isYuki && (
            <div
              className="absolute right-0 md:right-12 bottom-0 transition-all duration-500"
              style={{
                transform: `translateY(${isTyping ? '8px' : '0px'})`,
                opacity: 1,
                height: '70%',
              }}
            >
              <CharacterPortrait
                character="yuki"
                expression={(node.expression || 'normal') as Expression}
                size={400}
              />
            </div>
          )}

          {/* Left character (Hana) */}
          {isHana && (
            <div
              className="absolute left-0 md:left-12 bottom-0 transition-all duration-500"
              style={{
                transform: `translateY(${isTyping ? '8px' : '0px'})`,
                opacity: 1,
                height: '70%',
              }}
            >
              <CharacterPortrait
                character="hana"
                expression={(node.expression || 'normal') as Expression}
                size={400}
              />
            </div>
          )}

          {/* For other speakers, show on right */}
          {!isHana && !isYuki && !isNarrator && (
            <div
              className="absolute right-0 md:right-12 bottom-0"
              style={{ height: '65%' }}
            >
              <CharacterPortrait
                character={node.speaker}
                expression={(node.expression || 'normal') as Expression}
                size={320}
              />
            </div>
          )}
        </div>
      </div>

      {/* Skip indicator */}
      <div className="absolute top-4 right-4 text-white/40 text-xs pointer-events-none animate-pulse">
        {isTyping ? 'Click để bỏ qua ▶▶' : ''}
      </div>

      {/* Dialogue box */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto">
          {/* Speaker name plate */}
          {!isNarrator && (
            <div
              className="inline-block px-6 py-2 rounded-t-lg font-bold text-white shadow-lg mb-[-1px] relative z-10"
              style={{
                background: speaker.color,
                textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              }}
            >
              {speaker.name}
            </div>
          )}

          {/* Text box */}
          <div
            className={`relative px-6 md:px-10 py-6 md:py-8 rounded-lg ${
              isNarrator ? 'rounded-tr-lg' : 'rounded-tl-lg'
            } shadow-2xl backdrop-blur-md`}
            style={{
              background: isNarrator
                ? 'linear-gradient(to bottom, rgba(0,0,0,0.85), rgba(0,0,0,0.9))'
                : 'linear-gradient(to bottom, rgba(20,20,30,0.92), rgba(15,15,25,0.95))',
              border: `2px solid ${speaker.color}80`,
              minHeight: '120px',
            }}
          >
            {/* Narrator indicator */}
            {isNarrator && (
              <div className="text-white/40 text-xs italic mb-2 uppercase tracking-widest">
                ✦ Hồi thuật ✦
              </div>
            )}

            {/* Text */}
            <p
              className={`text-base md:text-lg leading-relaxed ${
                isNarrator ? 'text-white/80 italic' : 'text-white'
              }`}
              style={{ fontFamily: '"Segoe UI", "Hiragino Sans", sans-serif' }}
            >
              {displayedText}
              {isTyping && <span className="inline-block w-2 h-4 bg-white/60 ml-1 animate-pulse" />}
            </p>

            {/* Choices */}
            {showChoices && node.choices && (
              <div className="mt-4 space-y-2 animate-[fadeInUp_0.3s_ease-out]">
                {node.choices.map((choice, i) => (
                  <ChoiceButton
                    key={i}
                    text={choice.text}
                    color={speaker.color}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChoice(choice.next);
                    }}
                  />
                ))}
              </div>
            )}

            {/* Continue indicator */}
            {!isTyping && !node.choices && (
              <div className="absolute bottom-3 right-4 text-white/60 animate-bounce">
                ▼
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

function ChoiceButton({
  text,
  color,
  onClick,
}: {
  text: string;
  color: string;
  onClick: (e: React.MouseEvent) => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block w-full text-left px-4 py-3 rounded-md transition-all duration-150 border"
      style={{
        background: hovered ? `${color}40` : 'rgba(255,255,255,0.05)',
        borderColor: hovered ? color : 'rgba(255,255,255,0.2)',
        color: 'white',
        transform: hovered ? 'translateX(8px)' : 'translateX(0)',
      }}
    >
      <span className="mr-2 opacity-50">▸</span>
      {text}
    </button>
  );
}
