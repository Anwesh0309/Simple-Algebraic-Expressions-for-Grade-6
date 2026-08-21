import React, { useState, useEffect } from 'react';
import { Home, Sparkles, BookOpen, Cpu, Award, Volume2, VolumeX, RotateCcw, X } from 'lucide-react';
import { audioManager } from '../../utils/audio';

export function PhaseNav({ currentPhase, setPhase, phaseCompletion, onReset }) {
  const [isMuted, setIsMuted] = useState(audioManager.isMuted);

  useEffect(() => {
    return audioManager.subscribe((muted) => setIsMuted(muted));
  }, []);

  const toggleMute = () => {
    audioManager.toggleMute();
  };

  const phases = [
    { id: 'wonder', num: '01', label: 'Wonder', icon: Sparkles },
    { id: 'story', num: '02', label: 'Story', icon: BookOpen },
    { id: 'simulate', num: '03', label: 'Simulate', icon: Cpu },
    { id: 'practice', num: '04', label: 'Practice', icon: Award },
    { id: 'reflect', num: '05', label: 'Reflect', icon: Award },
  ];

  return (
    <div className="w-full px-4 py-3 flex items-center justify-between z-50 shrink-0 select-none relative">
      {/* Top Left: Home Button Pill */}
      <button
        onClick={() => {
          audioManager.stop();
          setPhase('cover');
        }}
        className="bg-[#1c1248]/90 border border-purple-500/40 rounded-xl px-4 py-2 flex items-center gap-2 text-white font-heading font-black text-sm sm:text-base hover:bg-purple-900/80 shadow-lg transition-all cursor-pointer"
      >
        <span className="text-lg">🏠</span>
        <span>Home</span>
      </button>

      {/* Top Center: Floating Phase Capsule Group */}
      <nav className="bg-[#1c1248]/95 border border-purple-500/40 rounded-full px-3 py-1.5 flex items-center gap-1.5 sm:gap-2 shadow-2xl backdrop-blur-md overflow-x-auto no-scrollbar">
        {phases.map((p) => {
          const Icon = p.icon;
          const isActive = currentPhase === p.id;
          const isDone = phaseCompletion[p.id];

          return (
            <button
              key={p.id}
              onClick={() => {
                audioManager.stop();
                setPhase(p.id);
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm sm:text-base font-heading font-black transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30 ring-2 ring-purple-300 scale-105'
                  : isDone
                  ? 'bg-purple-900/50 text-purple-100 border border-purple-500/40 hover:bg-purple-800/60'
                  : 'bg-slate-900/50 text-slate-200 border border-slate-700/50 hover:bg-purple-950/40'
              }`}
            >
              <span className={`px-2 py-0.5 rounded-full text-xs font-black ${isActive ? 'bg-amber-400 text-slate-950' : 'bg-purple-950 text-purple-300'}`}>
                {p.num}
              </span>
              <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300 animate-pulse' : ''}`} />
              <span>{p.label}</span>
            </button>
          );
        })}

        {/* Muted / Audio Pill Button */}
        <button
          onClick={toggleMute}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm sm:text-base font-heading font-black transition-all shrink-0 border cursor-pointer ${
            isMuted
              ? 'bg-red-950/80 border-red-500/60 text-red-300 hover:bg-red-900/90'
              : 'bg-purple-900/60 border-purple-400/50 text-amber-300 hover:bg-purple-800/80'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span>{isMuted ? 'Muted' : 'Audio'}</span>
        </button>
      </nav>

      {/* Top Right: Close X Button */}
      <button
        onClick={() => {
          audioManager.stop();
          setPhase('cover');
        }}
        className="w-9 h-9 rounded-lg bg-sky-500 text-white flex items-center justify-center shadow-lg hover:bg-sky-400 transition-colors cursor-pointer"
        title="Close"
      >
        <X className="w-6 h-6 stroke-[3]" />
      </button>

    </div>
  );
}

