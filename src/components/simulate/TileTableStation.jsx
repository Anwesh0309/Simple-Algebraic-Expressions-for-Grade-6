import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, Minus, CheckCircle2, RefreshCw } from 'lucide-react';
import { audioManager } from '../../utils/audio';
import { FeedbackModal } from '../practice/FeedbackModal';

export function TileTableStation({ onStationComplete }) {
  const [problemIndex, setProblemIndex] = useState(0);
  const [xTiles, setXTiles] = useState(0);
  const [unitTiles, setUnitTiles] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrectCheck, setIsCorrectCheck] = useState(false);
  const [feedbackExplanation, setFeedbackExplanation] = useState('');

  const targets = [
    { expr: "3x + 2", targetX: 3, targetUnit: 2, audioId: "sim_st1_target1" },
    { expr: "2x + 4", targetX: 2, targetUnit: 4, audioId: "sim_st1_target2" },
    { expr: "4x + 1", targetX: 4, targetUnit: 1, audioId: "sim_st1_target3" },
  ];

  const current = targets[problemIndex];

  useEffect(() => {
    audioManager.playPhrase(current.audioId);
    setIsSuccess(false);
    setShowFeedback(false);
  }, [problemIndex]);

  const handleCheck = () => {
    const correct = xTiles === current.targetX && unitTiles === current.targetUnit;
    setIsCorrectCheck(correct);
    if (correct) {
      setIsSuccess(true);
      setFeedbackExplanation(`Spot on! You built ${current.expr} using ${current.targetX} 'x' tiles and ${current.targetUnit} unit tiles.`);
    } else {
      setFeedbackExplanation(`Target is ${current.expr}. You built ${xTiles}x + ${unitTiles}. Adjust your tiles and try again!`);
    }
    setShowFeedback(true);
  };

  const handleFeedbackContinue = () => {
    setShowFeedback(false);
    if (isCorrectCheck) {
      if (problemIndex < targets.length - 1) {
        setXTiles(0);
        setUnitTiles(0);
        setProblemIndex(prev => prev + 1);
      } else {
        onStationComplete();
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 md:p-3 select-none relative">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
            Station 1: Tile Table (Algebra Tiles)
          </h3>
          <p className="font-body font-bold text-xs sm:text-sm text-purple-200">
            Build target expression using variable 'x' tiles and unit '1' tiles.
          </p>
        </div>
        <div className="px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 font-heading font-black text-xs sm:text-sm shrink-0">
          Target {problemIndex + 1} of 3
        </div>
      </div>

      {/* Target Display */}
      <div className="glass-panel p-3.5 rounded-2xl border-amber-400/30 flex items-center justify-between bg-purple-950/40 my-2">
        <span className="font-heading font-black text-sm sm:text-base text-purple-300">Target Expression:</span>
        <span className="font-heading font-black text-4xl sm:text-5xl text-amber-400 drop-shadow-[0_0_12px_rgba(245,179,1,0.6)]">
          {current.expr}
        </span>
      </div>

      {/* Interactive Tile Workspace */}
      <div className="bg-slate-950/70 border border-purple-500/30 rounded-2xl p-4 min-h-[170px] flex flex-col justify-between">
        <div className="flex flex-wrap gap-2.5 items-center justify-center min-h-[100px]">
          {/* Render X Tiles */}
          {Array.from({ length: xTiles }).map((_, idx) => (
            <button
              key={`x-${idx}`}
              onClick={() => setXTiles(prev => Math.max(0, prev - 1))}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 border border-purple-300 text-white font-heading font-black text-lg shadow-md hover:scale-105 transition-all cursor-pointer group"
              title="Click to remove tile"
            >
              <span>x</span>
              <span className="hidden group-hover:inline text-xs text-red-300 ml-1">×</span>
            </button>
          ))}

          {/* Render Unit 1 Tiles */}
          {Array.from({ length: unitTiles }).map((_, idx) => (
            <button
              key={`u-${idx}`}
              onClick={() => setUnitTiles(prev => Math.max(0, prev - 1))}
              className="w-11 h-11 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 border border-amber-200 text-slate-950 font-heading font-black text-lg flex items-center justify-center shadow-md hover:scale-105 transition-all cursor-pointer group"
              title="Click to remove tile"
            >
              <span>1</span>
            </button>
          ))}

          {xTiles === 0 && unitTiles === 0 && (
            <span className="font-body font-bold text-sm text-slate-400 italic">
              Tap + Tile buttons below to place tiles on workspace...
            </span>
          )}
        </div>

        {/* Current Counts Summary */}
        <div className="flex items-center justify-center gap-6 text-sm font-heading font-black text-slate-300 border-t border-purple-500/20 pt-2">
          <span>Variables: <strong className="text-purple-400 text-base">{xTiles}x</strong></span>
          <span>Constants: <strong className="text-amber-400 text-base">+{unitTiles}</strong></span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between gap-3 mt-2">
        <div className="flex items-center gap-2 flex-wrap">
          {/* X Tile Controls */}
          <div className="flex items-center bg-purple-950/80 border border-purple-400/50 rounded-xl overflow-hidden shadow-md">
            <button
              onClick={() => setXTiles(prev => Math.max(0, prev - 1))}
              className="p-2 text-white hover:bg-purple-800 cursor-pointer"
              title="Remove x tile"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 font-heading font-black text-sm text-purple-200">
              'x' Tile ({xTiles})
            </span>
            <button
              onClick={() => setXTiles(prev => prev + 1)}
              className="p-2 bg-purple-600 text-white hover:bg-purple-500 cursor-pointer"
              title="Add x tile"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Unit 1 Tile Controls */}
          <div className="flex items-center bg-purple-950/80 border border-amber-400/50 rounded-xl overflow-hidden shadow-md">
            <button
              onClick={() => setUnitTiles(prev => Math.max(0, prev - 1))}
              className="p-2 text-amber-300 hover:bg-amber-900 cursor-pointer"
              title="Remove 1 tile"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 font-heading font-black text-sm text-amber-300">
              '1' Tile ({unitTiles})
            </span>
            <button
              onClick={() => setUnitTiles(prev => prev + 1)}
              className="p-2 bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
              title="Add 1 tile"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Clear Button */}
          <button
            onClick={() => { setXTiles(0); setUnitTiles(0); }}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-red-400 cursor-pointer"
            title="Clear Workspace"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {/* Check Button */}
        <button
          onClick={handleCheck}
          className="btn-primary px-6 py-2.5 text-sm md:text-base font-black flex items-center gap-2 cursor-pointer shadow-amber-500/50 shrink-0"
        >
          {isSuccess ? <CheckCircle2 className="w-5 h-5 text-slate-950" /> : <Sparkles className="w-5 h-5" />}
          <span>Check Tiles</span>
        </button>
      </div>

      {/* 1-Second Auto-Advancing Practice Phase Popup */}
      {showFeedback && (
        <FeedbackModal
          isCorrect={isCorrectCheck}
          correctAnswer={current.expr}
          explanation={feedbackExplanation}
          onContinue={handleFeedbackContinue}
        />
      )}
    </div>
  );
}
