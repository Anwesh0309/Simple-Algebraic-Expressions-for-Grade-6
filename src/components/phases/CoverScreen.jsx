import React from 'react';
import { Sparkles, ArrowRight, X, Search, BookOpen, FlaskConical, Gamepad2, ClipboardList } from 'lucide-react';
import { audioManager } from '../../utils/audio';

export function CoverScreen({ onStart }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 md:p-6 text-center overflow-hidden relative select-none">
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

      {/* Top Right Close Button */}
      <button
        onClick={() => {}}
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-lg bg-sky-500 text-white flex items-center justify-center shadow-lg hover:bg-sky-400 transition-colors"
        title="Close"
      >
        <X className="w-6 h-6 stroke-[3]" />
      </button>

      {/* Top Badge */}
      <div className="z-10 mt-1">
        <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#271b56]/90 border border-purple-400/50 text-white font-heading font-extrabold text-sm md:text-base tracking-wide shadow-lg shadow-purple-950/50">
          <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300 animate-pulse" />
          <span>MOE Curriculum · Grade 6</span>
        </div>
      </div>

      {/* Hero Title */}
      <div className="z-10 flex flex-col items-center gap-0 my-1">
        <h1 className="font-heading font-black text-5xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none drop-shadow-md">
          Algebra Quest
        </h1>
        <h2 className="font-heading font-black text-5xl sm:text-6xl md:text-7xl text-amber-400 tracking-tight leading-none drop-shadow-[0_4px_25px_rgba(245,179,1,0.5)]">
          Simple Expressions
        </h2>
      </div>

      {/* Mascot Speech Hook Pill */}
      <div className="z-10 flex items-center justify-center my-1">
        {/* Rounded Mascot Avatar Icon */}
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 border-4 border-amber-300 shadow-2xl flex items-center justify-center text-4xl shadow-amber-500/50 z-10 -mr-5 shrink-0">
          🦊
        </div>

        {/* White Speech Bubble Pill */}
        <div className="bg-white text-slate-900 font-heading font-black text-base md:text-lg lg:text-xl px-7 py-3 rounded-full shadow-2xl flex items-center gap-2 border border-slate-100">
          <span>Ready to crack the code of numbers? 🔐</span>
        </div>
      </div>

      {/* Pitch Text */}
      <p className="z-10 max-w-3xl text-center text-white font-body font-black text-lg sm:text-xl md:text-2xl leading-snug tracking-wide px-4 drop-shadow-md">
        Join Archie & Maya on a mission to write, simplify, and evaluate algebraic expressions using letters, tiles, and real-life mysteries!
      </p>


      {/* YOUR LEARNING JOURNEY Box */}
      <div className="z-10 max-w-3xl w-full bg-[#1b1244]/90 border border-purple-500/40 rounded-3xl p-4 md:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center gap-3">
        <span className="font-heading font-black text-xs sm:text-sm uppercase tracking-widest text-amber-400">
          YOUR LEARNING JOURNEY
        </span>

        <div className="w-full flex flex-col items-center gap-3">
          {/* Top Row: Wonder -> Story -> Simulate */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 w-full">
            {/* Step 1: Wonder */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-purple-600/40 border-2 border-purple-400 flex items-center justify-center text-purple-300 shrink-0 shadow-md">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Wonder</div>
                <div className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">Spark curiosity</div>
              </div>
            </div>

            <span className="text-purple-400 font-black text-sm sm:text-base">→</span>

            {/* Step 2: Story */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-amber-600/40 border-2 border-amber-400 flex items-center justify-center text-amber-300 shrink-0 shadow-md">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Story</div>
                <div className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">Hear the tale</div>
              </div>
            </div>

            <span className="text-purple-400 font-black text-sm sm:text-base">→</span>

            {/* Step 3: Simulate */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-cyan-600/40 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shrink-0 shadow-md">
                <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Simulate</div>
                <div className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">Explore & discover</div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Practice -> Reflect */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 md:gap-12 w-full">
            {/* Step 4: Practice */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-indigo-600/40 border-2 border-indigo-400 flex items-center justify-center text-indigo-300 shrink-0 shadow-md">
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Practice</div>
                <div className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">Test your skills</div>
              </div>
            </div>

            <span className="text-purple-400 font-black text-sm sm:text-base">→</span>

            {/* Step 5: Reflect */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-blue-600/40 border-2 border-blue-400 flex items-center justify-center text-blue-300 shrink-0 shadow-md">
                <ClipboardList className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Reflect</div>
                <div className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">What did you learn?</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary CTA Button */}
      <div className="z-10 my-1">
        <button
          onClick={() => {
            audioManager.playPhrase('wonder_hook_1');
            onStart();
          }}
          className="px-12 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-black text-xl md:text-2xl shadow-[0_0_35px_rgba(245,179,1,0.7)] hover:scale-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-amber-300"
        >
          <span>🚀 Begin Your Journey!</span>
        </button>
      </div>

      {/* Bottom 3 Feature Cards */}
      <div className="z-10 max-w-3xl w-full grid grid-cols-3 gap-3 mb-1">
        {/* Card 1 */}
        <div className="bg-[#1b1244]/90 border border-purple-500/40 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-blue-600/40 border border-blue-400 text-blue-300 font-heading font-black text-sm md:text-base flex items-center justify-center mb-1 shadow-md">
            🔤
          </div>
          <span className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Letters & Terms</span>
          <span className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">Variables & expressions</span>
        </div>

        {/* Card 2 */}
        <div className="bg-[#1b1244]/90 border border-purple-500/40 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-red-600/40 border border-red-400 text-red-300 font-heading font-black text-sm md:text-base flex items-center justify-center mb-1 shadow-md">
            🧱
          </div>
          <span className="font-heading font-black text-xs sm:text-sm md:text-base text-white">Simulations</span>
          <span className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">Interactive labs</span>
        </div>

        {/* Card 3 */}
        <div className="bg-[#1b1244]/90 border border-purple-500/40 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-amber-600/40 border border-amber-400 text-amber-300 font-heading font-black text-sm md:text-base flex items-center justify-center mb-1 shadow-md">
            🏆
          </div>
          <span className="font-heading font-black text-xs sm:text-sm md:text-base text-white">10 Game Worlds</span>
          <span className="font-body font-extrabold text-[10px] sm:text-xs text-purple-200">XP & awards</span>
        </div>
      </div>
    </div>
  );
}
