import React from 'react';
import { Lock, Play } from 'lucide-react';
import worlds from '../../content/worlds.json';

export function WorldSelectGrid({ userWorlds, onSelectWorld }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 md:p-6 overflow-hidden relative select-none">
      {/* Header */}
      <div className="text-center mt-1">
        <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight flex items-center justify-center gap-3">
          <span className="text-4xl sm:text-5xl">🎮</span>
          <span>Practice — Choose Your World!</span>
        </h2>
        <p className="font-body font-bold text-base sm:text-lg md:text-xl text-purple-200 mt-1.5">
          Answer questions in each world. Earn stars and XP!
        </p>
      </div>

      {/* 10 Worlds Grid (5 cols x 2 rows) */}
      <div className="max-w-5xl w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4 my-auto">
        {worlds.map((w) => {
          const userW = userWorlds[w.id] || { unlocked: false, stars: 0 };
          const isUnlocked = userW.unlocked || w.id === 'w1';

          return (
            <div
              key={w.id}
              onClick={() => {
                if (isUnlocked) onSelectWorld(w.id);
              }}
              className={`rounded-2xl p-4 flex flex-col items-center justify-between text-center min-h-[190px] relative border transition-all ${
                isUnlocked
                  ? 'bg-[#1c1248]/95 border-2 border-purple-400/60 shadow-xl shadow-purple-500/20 hover:scale-105 cursor-pointer'
                  : 'bg-[#130b38]/60 border border-purple-500/20 opacity-60 cursor-not-allowed'
              }`}
            >
              {/* Lock Badge for Locked Worlds */}
              {!isUnlocked && (
                <div className="absolute top-3 right-3 text-sm opacity-60 text-purple-300">
                  <Lock className="w-5 h-5" />
                </div>
              )}

              {/* World Main Icon */}
              <div className="text-5xl sm:text-6xl my-1.5 group-hover:scale-110 transition-transform">
                {w.icon}
              </div>

              {/* Title & Question Range */}
              <div className="my-1 w-full">
                <h4 className="font-heading font-black text-base sm:text-lg text-white line-clamp-1">
                  {w.title.replace(/^\d+\.\s*/, '')}
                </h4>
                <p className="font-body font-bold text-xs sm:text-sm text-purple-200/90 mt-0.5">
                  Questions {w.range ? `${w.range[0]}–${w.range[1]}` : '1–10'}
                </p>
              </div>

              {/* Action Button for Unlocked World */}
              {isUnlocked && (
                <button className="w-full py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-heading font-black text-xs sm:text-sm shadow-md shadow-pink-500/40 hover:scale-105 transition-transform flex items-center justify-center gap-1.5 mt-2 cursor-pointer border border-pink-400/50">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>PRACTICE</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
