import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { audioManager } from '../../utils/audio';
import worlds from '../../content/worlds.json';

export function ReflectScreen({ storeState, onSetReflectionText, onResetLesson }) {
  const [reflectionInput, setReflectionInput] = useState(storeState.reflectionText || '');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    audioManager.playPhrase('reflect_prompt');
  }, []);

  // Calculate total stars
  const totalStars = Object.values(storeState.worlds).reduce(
    (acc, curr) => acc + (curr.stars || 0),
    0
  );

  const handleComplete = () => {
    onSetReflectionText(reflectionInput);
    setIsCompleted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
    audioManager.playPhrase('reflect_complete');
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 md:p-6 overflow-hidden relative select-none">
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

      {/* Main Reflect & Scoreboard Card Modal */}
      <div className="z-10 max-w-5xl w-full bg-[#1b1246]/95 border border-purple-500/40 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md flex flex-col items-center justify-between my-auto relative">
        {/* Top Glow Handle */}
        <div className="w-28 h-2 bg-cyan-400 rounded-full mx-auto shadow-[0_0_15px_rgba(34,211,238,0.9)] mb-3" />

        {/* Title */}
        <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight text-center flex items-center justify-center gap-3 mb-6">
          <span className="text-4xl sm:text-5xl">🏆</span>
          <span>Reflect & Scoreboard</span>
        </h2>

        {/* 3 Stat Cards Row */}
        <div className="grid grid-cols-3 gap-4 w-full mb-6">
          {/* Card 1: Total XP */}
          <div className="bg-[#130932]/90 border border-purple-500/30 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center shadow-inner">
            <span className="text-3xl sm:text-4xl mb-1">✨</span>
            <span className="font-heading font-black text-4xl sm:text-5xl text-amber-400">
              {storeState.totalXP || 0}
            </span>
            <span className="font-heading font-black text-sm sm:text-base text-purple-200 mt-1">
              Total XP
            </span>
          </div>

          {/* Card 2: Stars */}
          <div className="bg-[#130932]/90 border border-purple-500/30 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center shadow-inner">
            <span className="text-3xl sm:text-4xl mb-1">⭐</span>
            <span className="font-heading font-black text-4xl sm:text-5xl text-amber-400">
              {totalStars} <span className="text-lg sm:text-xl font-bold text-purple-300">/ 30</span>
            </span>
            <span className="font-heading font-black text-sm sm:text-base text-purple-200 mt-1">
              Stars
            </span>
          </div>

          {/* Card 3: Best Streak */}
          <div className="bg-[#130932]/90 border border-purple-500/30 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center shadow-inner">
            <span className="text-3xl sm:text-4xl mb-1">🔥</span>
            <span className="font-heading font-black text-4xl sm:text-5xl text-amber-400">
              {storeState.bestStreak || 0}
            </span>
            <span className="font-heading font-black text-sm sm:text-base text-purple-200 mt-1">
              Best Streak
            </span>
          </div>
        </div>

        {/* World Results Section */}
        <div className="w-full mb-4">
          <h4 className="font-heading font-black text-sm sm:text-base text-amber-400 tracking-wider uppercase mb-2 text-center">
            WORLD RESULTS
          </h4>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 w-full">
            {worlds.map((w, idx) => {
              const userW = storeState.worlds[w.id];
              const stars = userW?.stars || 0;
              return (
                <div
                  key={w.id}
                  className="bg-[#130932]/70 border border-purple-500/30 rounded-xl p-2.5 text-center flex flex-col items-center justify-center min-h-[60px]"
                >
                  <span className="font-heading font-black text-xs sm:text-sm text-purple-300">
                    W{idx + 1}
                  </span>
                  <span className="font-heading font-bold text-base text-slate-400 mt-0.5">
                    {stars > 0 ? '⭐'.repeat(stars) : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Horizontal Separator */}
        <div className="w-full border-t border-purple-500/20 my-3" />

        {/* Bottom Reflection Prompt Section */}
        <div className="w-full flex flex-col gap-2.5">
          <h3 className="font-heading font-black text-lg sm:text-xl md:text-2xl text-white text-center leading-snug">
            What did you learn about substituting values into algebraic expressions and formulas? Explain it to Byte with an example!
          </h3>

          <div className="flex items-start gap-4 w-full">
            {/* Robot Mascot Frame */}
            <div className="w-16 h-16 rounded-2xl bg-purple-950 border border-cyan-400/40 flex items-center justify-center text-4xl shrink-0 mt-1 shadow-md">
              🤖
            </div>

            {/* Textarea */}
            <div className="flex-1 flex flex-col">
              <textarea
                value={reflectionInput}
                onChange={(e) => setReflectionInput(e.target.value)}
                placeholder="Dear Byte, when we substitute a value into 4x or P = 2(l+b), we replace the variable with the number..."
                className="w-full bg-[#130b36]/90 border border-purple-500/30 rounded-2xl p-4 text-white font-body font-bold text-base sm:text-lg focus:outline-none focus:border-cyan-400 min-h-[110px] resize-none shadow-inner"
              />
              <span className="text-xs sm:text-sm font-heading font-black text-purple-300/80 text-right mt-1">
                {reflectionInput.length} / 10 min chars
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Action Button */}
        <button
          onClick={handleComplete}
          disabled={reflectionInput.length < 10}
          className={`px-10 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-black text-xl md:text-2xl shadow-[0_0_30px_rgba(245,179,1,0.8)] hover:scale-105 active:scale-98 transition-all border border-amber-300 cursor-pointer mt-3 ${
            reflectionInput.length < 10 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <span>Complete Lesson! 🎉</span>
        </button>
      </div>
    </div>
  );
}
