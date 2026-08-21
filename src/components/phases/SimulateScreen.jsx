import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { audioManager } from '../../utils/audio';
import { TileTableStation } from '../simulate/TileTableStation';
import { BalanceBenchStation } from '../simulate/BalanceBenchStation';
import { TermSorterStation } from '../simulate/TermSorterStation';

export function SimulateScreen({ onNext, onPhaseComplete }) {
  const [activeStation, setActiveStation] = useState(1);
  const [completedStations, setCompletedStations] = useState({
    1: false,
    2: false,
    3: false
  });

  useEffect(() => {
    audioManager.playPhrase('sim_intro');
  }, []);

  const handleStationComplete = (stationId) => {
    setCompletedStations(prev => {
      const updated = { ...prev, [stationId]: true };
      if (Object.values(updated).every(Boolean)) {
        onPhaseComplete();
      }
      return updated;
    });

    if (stationId < 3) {
      setActiveStation(stationId + 1);
    }
  };

  const stations = [
    { id: 1, name: "Station 1: Tile Table", icon: "🧱", desc: "Algebra Tiles" },
    { id: 2, name: "Station 2: Balance Bench", icon: "⚖️", desc: "Substitution Scale" },
    { id: 3, name: "Station 3: Term Sorter", icon: "🧩", desc: "Combine Like Terms" },
  ];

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

      {/* Main Simulation Modal Card */}
      <div className="z-10 max-w-5xl w-full bg-[#1b1246]/95 border border-purple-500/40 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md flex flex-col my-auto relative">
        {/* Top Glow Handle */}
        <div className="w-28 h-2 bg-cyan-400 rounded-full mx-auto shadow-[0_0_15px_rgba(34,211,238,0.9)] mb-3" />

        {/* Title */}
        <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight text-center flex items-center justify-center gap-3 mb-6">
          <span className="text-4xl sm:text-5xl">🧪</span>
          <span>Simulation Stations</span>
        </h2>

        {/* Two-Column Rail & Workspace */}
        <div className="w-full flex flex-col md:flex-row gap-6 items-stretch">
          {/* Left Column: Station Selector Rail */}
          <div className="w-full md:w-4/12 flex flex-col justify-between gap-4 shrink-0">
            <div className="flex flex-col gap-3.5">
              {stations.map(st => {
                const isActive = activeStation === st.id;
                const isDone = completedStations[st.id];

                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      audioManager.stop();
                      setActiveStation(st.id);
                    }}
                    className={`w-full p-4 rounded-2xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'border-2 border-cyan-400 bg-cyan-950/50 text-white shadow-lg shadow-cyan-500/20 scale-[1.02]'
                        : isDone
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200 hover:bg-emerald-900/40'
                        : 'border-purple-500/30 bg-purple-950/30 text-purple-200 hover:bg-purple-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                        isActive ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'bg-purple-950 text-purple-300 border border-purple-500/30'
                      }`}>
                        {st.icon}
                      </div>
                      <div>
                        <span className="font-heading font-black text-base sm:text-lg block">
                          {st.name}
                        </span>
                        <span className="font-body font-bold text-xs sm:text-sm text-purple-300 block">
                          {st.desc}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-purple-900/60 border border-purple-400/40 text-purple-300 font-heading font-black text-xs">
                          Station {st.id}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Left: Go to Practice Phase Button */}
            <button
              onClick={() => {
                audioManager.stop();
                onNext();
              }}
              className="w-full py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-black text-lg md:text-xl shadow-[0_0_30px_rgba(245,179,1,0.8)] hover:scale-105 active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-amber-300 mt-2"
            >
              <span>Go to Practice Phase!</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Right Column: Active Interactive Station Workspace */}
          <div className="w-full md:w-8/12 bg-[#130932]/90 border border-purple-500/30 rounded-2xl p-5 shadow-inner flex flex-col justify-between min-h-[380px] md:min-h-[440px]">
            {activeStation === 1 && (
              <TileTableStation onStationComplete={() => handleStationComplete(1)} />
            )}
            {activeStation === 2 && (
              <BalanceBenchStation onStationComplete={() => handleStationComplete(2)} />
            )}
            {activeStation === 3 && (
              <TermSorterStation onStationComplete={() => handleStationComplete(3)} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
