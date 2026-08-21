import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, Scale, Plus, Minus } from 'lucide-react';
import { audioManager } from '../../utils/audio';
import { FeedbackModal } from '../practice/FeedbackModal';

export function BalanceBenchStation({ onStationComplete }) {
  const [problemIndex, setProblemIndex] = useState(0);
  const [xValue, setXValue] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrectCheck, setIsCorrectCheck] = useState(false);
  const [feedbackExplanation, setFeedbackExplanation] = useState('');

  const targets = [
    { expr: "2x + 5", targetX: 4, evaluated: 13, audioId: "sim_st2_target1" },
    { expr: "3x - 2", targetX: 6, evaluated: 16, audioId: "sim_st2_target2" },
    { expr: "4x + 3", targetX: 5, evaluated: 23, audioId: "sim_st2_target3" },
  ];

  const current = targets[problemIndex];

  useEffect(() => {
    audioManager.playPhrase(current.audioId);
    setIsSuccess(false);
    setShowFeedback(false);
    setXValue(1);
  }, [problemIndex]);

  // Compute live value based on formula
  const computeLiveValue = () => {
    if (problemIndex === 0) return 2 * xValue + 5;
    if (problemIndex === 1) return 3 * xValue - 2;
    if (problemIndex === 2) return 4 * xValue + 3;
    return 0;
  };

  const liveVal = computeLiveValue();
  const isBalanced = xValue === current.targetX;

  const handleCheck = () => {
    const correct = isBalanced;
    setIsCorrectCheck(correct);
    if (correct) {
      setIsSuccess(true);
      setFeedbackExplanation(`Perfect Balance! Substituting x = ${current.targetX} into ${current.expr} equals ${current.evaluated}.`);
    } else {
      setFeedbackExplanation(`Scale unbalanced! When x = ${xValue}, ${current.expr} = ${liveVal}, but target is ${current.evaluated}. Adjust x!`);
    }
    setShowFeedback(true);
  };

  const handleFeedbackContinue = () => {
    setShowFeedback(false);
    if (isCorrectCheck) {
      if (problemIndex < targets.length - 1) {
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
            Station 2: Balance Bench (Substitution)
          </h3>
          <p className="font-body font-bold text-xs sm:text-sm text-purple-200">
            Set value of 'x' to evaluate expression and balance the see-saw scale.
          </p>
        </div>
        <div className="px-3.5 py-1.5 rounded-full bg-cyan-400/20 border border-cyan-400/50 text-cyan-300 font-heading font-black text-xs sm:text-sm shrink-0">
          Target {problemIndex + 1} of 3
        </div>
      </div>

      {/* Target Expression Card */}
      <div className="glass-panel p-3.5 rounded-2xl border-cyan-400/30 flex items-center justify-between bg-purple-950/40 my-2">
        <span className="font-heading font-black text-sm sm:text-base text-purple-300">Evaluate Expression:</span>
        <span className="font-heading font-black text-3xl sm:text-4xl text-cyan-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]">
          {current.expr} when x = {current.targetX}
        </span>
      </div>

      {/* Interactive Scale Graphic */}
      <div className="bg-slate-950/70 border border-purple-500/30 rounded-2xl p-4 flex flex-col items-center justify-between min-h-[170px]">
        {/* Scale Fulcrum & Arms */}
        <div className="w-full flex items-center justify-between gap-4 relative py-2">
          {/* Left Basket (Expression) */}
          <div className="flex-1 glass-panel p-3 rounded-xl text-center border-purple-400/40 bg-purple-900/40">
            <span className="font-heading font-black text-xs sm:text-sm text-purple-300 block">Expression Basket</span>
            <div className="text-2xl font-heading font-black text-white mt-1">
              {current.expr}
            </div>
            <div className="text-base font-heading font-black text-cyan-300">
              = {liveVal}
            </div>
          </div>

          {/* Scale Center Icon */}
          <div className="w-14 h-14 rounded-full bg-purple-900/80 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shadow-lg shrink-0">
            <Scale className={`w-8 h-8 ${isBalanced ? 'text-green-400 animate-bounce' : 'text-amber-400'}`} />
          </div>

          {/* Right Basket (Target Evaluated Total) */}
          <div className="flex-1 glass-panel p-3 rounded-xl text-center border-amber-400/40 bg-purple-900/40">
            <span className="font-heading font-black text-xs sm:text-sm text-amber-300 block">Target Weight</span>
            <div className="text-3xl font-heading font-black text-amber-400 mt-1">
              {current.evaluated}
            </div>
          </div>
        </div>

        {/* Value Slider & Plus/Minus Controls */}
        <div className="w-full max-w-md flex flex-col items-center gap-2 mt-2">
          <div className="flex items-center justify-between w-full text-sm font-heading font-black">
            <span className="text-purple-300">Adjust x value:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setXValue(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-lg bg-purple-900 border border-purple-400 text-white flex items-center justify-center hover:bg-purple-800 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-amber-400 text-base bg-purple-900/60 px-4 py-1 rounded-full border border-amber-400/30">
                x = {xValue}
              </span>
              <button
                onClick={() => setXValue(prev => Math.min(10, prev + 1))}
                className="w-8 h-8 rounded-lg bg-purple-900 border border-purple-400 text-white flex items-center justify-center hover:bg-purple-800 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <input
            type="range"
            min="1"
            max="10"
            value={xValue}
            onChange={(e) => setXValue(parseInt(e.target.value, 10))}
            className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="flex items-center justify-end mt-2">
        <button
          onClick={handleCheck}
          className="btn-primary px-6 py-2.5 text-sm md:text-base font-black flex items-center gap-2 cursor-pointer shadow-amber-500/50"
        >
          {isSuccess ? <CheckCircle2 className="w-5 h-5 text-slate-950" /> : <Sparkles className="w-5 h-5" />}
          <span>Check Balance</span>
        </button>
      </div>

      {/* 1-Second Auto-Advancing Practice Phase Popup */}
      {showFeedback && (
        <FeedbackModal
          isCorrect={isCorrectCheck}
          correctAnswer={`x = ${current.targetX}`}
          explanation={feedbackExplanation}
          onContinue={handleFeedbackContinue}
        />
      )}
    </div>
  );
}
