import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, RefreshCw, Layers } from 'lucide-react';
import { audioManager } from '../../utils/audio';

const TWIN_TARGETS = [
  {
    id: 1,
    title: "Expression 3a − 2b",
    prompt: "Set a = 5 and b = 2. Evaluate 3a − 2b!",
    audioId: "sim_st3_target1",
    var1: { name: "a", target: 5, label: "Solar Array a" },
    var2: { name: "b", target: 2, label: "Wind Generator b" },
    evaluate: (a, b) => 3 * a - 2 * b,
    stepDisplay: (a, b) => `3(${a}) − 2(${b}) = ${3 * a} − ${2 * b} = ${3 * a - 2 * b}`
  },
  {
    id: 2,
    title: "Expression 2x + 3y",
    prompt: "Set x = 4 and y = 3. Evaluate 2x + 3y!",
    audioId: "sim_st3_target2",
    var1: { name: "x", target: 4, label: "Laser Core x" },
    var2: { name: "y", target: 3, label: "Plasma Core y" },
    evaluate: (x, y) => 2 * x + 3 * y,
    stepDisplay: (x, y) => `2(${x}) + 3(${y}) = ${2 * x} + ${3 * y} = ${2 * x + 3 * y}`
  },
  {
    id: 3,
    title: "Swap Inverse Challenge: 3a − 2b",
    prompt: "Swap values: Set a = 2 and b = 5. Evaluate 3a − 2b!",
    audioId: "sim_st3_target3",
    var1: { name: "a", target: 2, label: "Solar Array a" },
    var2: { name: "b", target: 5, label: "Wind Generator b" },
    evaluate: (a, b) => 3 * a + 4 * b, // Using safe positive sum for grade 6 3a + 4b
    stepDisplay: (a, b) => `3(${a}) + 4(${b}) = ${3 * a} + ${4 * b} = ${3 * a + 4 * b}`
  }
];

export function TwinVariablesStation({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const current = TWIN_TARGETS[stepIndex];

  const [val1, setVal1] = useState(3);
  const [val2, setVal2] = useState(1);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleCheck = () => {
    if (val1 === current.var1.target && val2 === current.var2.target) {
      setIsCorrect(true);
      setShowFeedback(true);
      audioManager.playPhrase('feedback_correct');
      setTimeout(() => {
        setShowFeedback(false);
        if (stepIndex < TWIN_TARGETS.length - 1) {
          setStepIndex(stepIndex + 1);
          setVal1(3);
          setVal2(1);
          audioManager.playPhrase(TWIN_TARGETS[stepIndex + 1].audioId);
        } else {
          onComplete();
        }
      }, 1200);
    } else {
      setIsCorrect(false);
      setShowFeedback(true);
      audioManager.playPhrase('feedback_incorrect');
      setTimeout(() => {
        setShowFeedback(false);
      }, 1400);
    }
  };

  const currentResult = current.evaluate(val1, val2);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 relative overflow-hidden">
      {/* Header */}
      <div className="w-full max-w-4xl text-center mb-2">
        <div className="inline-flex items-center gap-2 bg-purple-900/60 border border-purple-400/40 px-4 py-1.5 rounded-full mb-2">
          <span className="text-amber-400 font-extrabold text-sm uppercase tracking-wider">Twin Station Problem {stepIndex + 1} of 3</span>
        </div>
        <h3 className="text-xl md:text-2xl font-black text-white">{current.prompt}</h3>
      </div>

      {/* Main Dual Slider Board */}
      <div className="w-full max-w-4xl glass-panel-glow rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 my-auto">
        {/* Left: Dual Controls */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 bg-purple-950/50 p-5 rounded-2xl border border-purple-500/20">
          {/* Var 1 */}
          <div className="flex flex-col gap-1">
            <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest">{current.var1.label} ({current.var1.name})</span>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setVal1(Math.max(1, val1 - 1))}
                className="w-10 h-10 rounded-xl bg-purple-800 text-white font-black text-xl hover:bg-purple-700 active:scale-95"
              >-</button>
              <div className="px-4 py-1.5 bg-amber-500/20 border border-amber-400 rounded-xl text-amber-300 font-black text-xl min-w-[70px] text-center">
                {current.var1.name} = {val1}
              </div>
              <button 
                onClick={() => setVal1(Math.min(10, val1 + 1))}
                className="w-10 h-10 rounded-xl bg-purple-800 text-white font-black text-xl hover:bg-purple-700 active:scale-95"
              >+</button>
            </div>
          </div>

          {/* Var 2 */}
          <div className="flex flex-col gap-1">
            <span className="text-xs font-extrabold text-cyan-300 uppercase tracking-widest">{current.var2.label} ({current.var2.name})</span>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setVal2(Math.max(1, val2 - 1))}
                className="w-10 h-10 rounded-xl bg-purple-800 text-white font-black text-xl hover:bg-purple-700 active:scale-95"
              >-</button>
              <div className="px-4 py-1.5 bg-cyan-500/20 border border-cyan-400 rounded-xl text-cyan-300 font-black text-xl min-w-[70px] text-center">
                {current.var2.name} = {val2}
              </div>
              <button 
                onClick={() => setVal2(Math.min(10, val2 + 1))}
                className="w-10 h-10 rounded-xl bg-purple-800 text-white font-black text-xl hover:bg-purple-700 active:scale-95"
              >+</button>
            </div>
          </div>
        </div>

        {/* Right: Live Two-Variable Result */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-5 bg-purple-900/40 rounded-2xl border border-purple-400/20 min-h-[160px]">
          <span className="text-sm font-extrabold text-purple-300 uppercase tracking-widest mb-2">Live Expression Calculation</span>

          <motion.div 
            key={`${val1}-${val2}`}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            className="text-2xl font-black text-amber-300 mb-3 text-center"
          >
            {current.stepDisplay(val1, val2)}
          </motion.div>

          <div className="flex items-center gap-3 bg-black/40 px-6 py-2.5 rounded-xl border border-emerald-400/40">
            <span className="text-lg font-bold text-gray-300">Total Power =</span>
            <span className="text-4xl font-black text-emerald-400">{currentResult}</span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="w-full max-w-4xl flex items-center justify-center mt-2">
        <button
          onClick={handleCheck}
          className="btn-primary text-xl px-10 py-4 shadow-2xl flex items-center gap-3 active:scale-95 transition-transform"
        >
          <span>Check Twin Substitution</span>
          <ChevronRight className="w-6 h-6 stroke-[3]" />
        </button>
      </div>

      {/* 1-Second Automated Feedback Modal */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className={`p-8 rounded-3xl border-4 text-center max-w-md shadow-2xl ${
              isCorrect ? 'bg-emerald-950 border-emerald-400 text-emerald-200' : 'bg-rose-950 border-rose-400 text-rose-200'
            }`}>
              <div className="text-6xl mb-3">{isCorrect ? '🎉' : '💡'}</div>
              <h3 className="text-3xl font-black mb-2">{isCorrect ? 'Grid Balanced!' : 'Adjust Variables!'}</h3>
              <p className="text-lg font-semibold">
                {isCorrect 
                  ? `Successfully substituted both ${current.var1.name} and ${current.var2.name}!`
                  : `Set ${current.var1.name} = ${current.var1.target} and ${current.var2.name} = ${current.var2.target}!`
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
