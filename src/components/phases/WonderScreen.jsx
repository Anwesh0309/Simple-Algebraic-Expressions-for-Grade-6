import React, { useState, useEffect } from 'react';
import { audioManager } from '../../utils/audio';

export function WonderScreen({ onNext }) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    audioManager.playPhrase('wonder_hook_main');
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 md:p-6 text-center overflow-hidden relative select-none">
      {/* Floating Ghost Background Numbers/Variables */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden font-heading font-black text-purple-400/10 z-0">
        <span className="absolute top-12 left-16 text-6xl">54</span>
        <span className="absolute top-20 left-24 text-7xl">100</span>
        <span className="absolute top-8 left-1/4 text-5xl">91</span>
        <span className="absolute top-16 left-[28%] text-3xl">11</span>
        <span className="absolute top-10 left-[32%] text-4xl">66</span>
        <span className="absolute top-8 left-1/2 text-5xl">90</span>
        <span className="absolute top-12 right-[28%] text-4xl">30</span>
        <span className="absolute top-8 right-[24%] text-3xl">69</span>
        <span className="absolute top-16 right-1/4 text-7xl">500</span>
        <span className="absolute top-12 right-12 text-6xl">90</span>
        <span className="absolute top-28 right-24 text-6xl">347</span>
        <span className="absolute bottom-36 left-12 text-7xl">200</span>
        <span className="absolute bottom-28 right-16 text-8xl">999</span>
        <span className="absolute bottom-44 right-32 text-5xl">123</span>
        <span className="absolute top-1/3 left-10 text-6xl">x</span>
        <span className="absolute bottom-1/3 left-16 text-5xl">n</span>
        <span className="absolute top-1/2 right-12 text-6xl">a</span>
      </div>

      {/* Main Wonder Card Modal */}
      <div className="z-10 max-w-3xl w-full bg-[#1b1246]/95 border border-purple-500/40 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md flex flex-col items-center text-center relative my-auto">
        {/* Top Glowing Purple Handle Bar */}
        <div className="w-20 h-2 rounded-full bg-purple-400/70 shadow-[0_0_15px_rgba(192,132,252,1)] mb-4" />

        {/* Title Header */}
        <div className="flex items-center justify-center gap-3 font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white mb-2 tracking-tight">
          <span className="text-3xl sm:text-4xl">🔮</span>
          <h2>Wonder Hook</h2>
        </div>

        {/* Co-Pilot Mascot Head Avatar */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-purple-950 border-2 border-cyan-400 flex items-center justify-center text-3xl mb-4 shadow-xl shadow-cyan-500/30">
          🤖
        </div>

        {/* Inner Dashed Highlight Box */}
        <div
          onClick={() => {
            if (!isRevealed) {
              setIsRevealed(true);
              audioManager.playPhrase('wonder_hook_reveal');
            }
          }}
          className={`w-full bg-[#130932]/90 border-2 border-dashed rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center my-3 cursor-pointer transition-all ${
            isRevealed
              ? 'border-amber-400/80 shadow-[0_0_25px_rgba(245,179,1,0.3)]'
              : 'border-purple-400/50 hover:border-amber-400/70 hover:bg-[#190c42]'
          }`}
        >
          <div className="text-5xl mb-2 animate-bounce">
            {isRevealed ? '📦' : '🎒'}
          </div>

          {isRevealed ? (
            <div className="flex flex-col items-center gap-2 animate-fade-in">
              <div className="text-5xl sm:text-6xl md:text-7xl font-heading font-black text-amber-400 tracking-tight drop-shadow-[0_0_20px_rgba(245,179,1,0.7)]">
                x + 5 Stickers!
              </div>
              <span className="font-heading font-extrabold text-sm sm:text-base text-green-400 tracking-wider">
                ✓ UNKNOWN QUANTITY DISCOVERED!
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-amber-300 tracking-tight">
                ✨ Tap to Reveal Expression! ✨
              </div>
              <span className="font-heading font-extrabold text-xs sm:text-sm text-purple-200 tracking-wider">
                LOCKED MYSTERY QUANTITY INSIDE
              </span>
            </div>
          )}
        </div>

        {/* Driving Question Prompt */}
        <p className="font-body font-black text-lg sm:text-xl md:text-2xl text-white max-w-2xl my-4 leading-snug tracking-wide drop-shadow-md">
          Maya has a secret box of <strong className="text-amber-400">x</strong> stickers and receives <strong className="text-amber-400">5</strong> more.
          <br className="hidden sm:inline" /> How can we count them without losing track?
        </p>

        {/* Primary CTA Button */}
        <div className="mt-2">
          <button
            onClick={() => {
              audioManager.stop();
              onNext();
            }}
            className="px-12 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-black text-xl md:text-2xl shadow-[0_0_35px_rgba(245,179,1,0.7)] hover:scale-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-amber-300"
          >
            <span>Discover the Story →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
