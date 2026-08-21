import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import { audioManager } from '../../utils/audio';

const FORMULA_TARGETS = [
  { 
    id: 1, 
    title: "Perimeter Formula P = 2(l + b)",
    prompt: "Substitute l = 8 and b = 4 into P = 2(l + b)!",
    audioId: "sim_st2_target1",
    formulaDisplay: "P = 2(l + b)",
    inputs: [
      { key: "l", name: "Length l", target: 8, options: [6, 8, 10] },
      { key: "b", name: "Width b", target: 4, options: [2, 4, 6] }
    ],
    evaluate: (vals) => 2 * (vals.l + vals.b),
    stepText: (vals) => `P = 2(${vals.l} + ${vals.b}) = 2(${vals.l + vals.b}) = ${2 * (vals.l + vals.b)}`
  },
  { 
    id: 2, 
    title: "Cost Formula C = 5n + 3",
    prompt: "Substitute n = 7 into cost formula C = 5n + 3!",
    audioId: "sim_st2_target2",
    formulaDisplay: "C = 5n + 3",
    inputs: [
      { key: "n", name: "Power Cells n", target: 7, options: [5, 7, 9] }
    ],
    evaluate: (vals) => 5 * vals.n + 3,
    stepText: (vals) => `C = 5(${vals.n}) + 3 = ${5 * vals.n} + 3 = ${5 * vals.n + 3}`
  },
  { 
    id: 3, 
    title: "Area Formula A = w × h",
    prompt: "Substitute w = 6 and h = 3 into area formula A = w × h!",
    audioId: "sim_st2_target3",
    formulaDisplay: "A = w × h",
    inputs: [
      { key: "w", name: "Width w", target: 6, options: [4, 6, 8] },
      { key: "h", name: "Height h", target: 3, options: [3, 5, 7] }
    ],
    evaluate: (vals) => vals.w * vals.h,
    stepText: (vals) => `A = ${vals.w} × ${vals.h} = ${vals.w * vals.h}`
  }
];

export function FormulaFactoryStation({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const current = FORMULA_TARGETS[stepIndex];
  
  // Selected values map
  const [selectedVals, setSelectedVals] = useState({ l: 6, b: 2, n: 5, w: 4, h: 3 });
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSelectOption = (key, val) => {
    setSelectedVals((prev) => ({ ...prev, [key]: val }));
  };

  const handleCheck = () => {
    let correct = true;
    current.inputs.forEach((input) => {
      if (selectedVals[input.key] !== input.target) {
        correct = false;
      }
    });

    if (correct) {
      setIsCorrect(true);
      setShowFeedback(true);
      audioManager.playPhrase('feedback_correct');
      setTimeout(() => {
        setShowFeedback(false);
        if (stepIndex < FORMULA_TARGETS.length - 1) {
          setStepIndex(stepIndex + 1);
          audioManager.playPhrase(FORMULA_TARGETS[stepIndex + 1].audioId);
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

  const currentResult = current.evaluate(selectedVals);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 relative overflow-hidden">
      {/* Header */}
      <div className="w-full max-w-4xl text-center mb-2">
        <div className="inline-flex items-center gap-2 bg-purple-900/60 border border-purple-400/40 px-4 py-1.5 rounded-full mb-2">
          <span className="text-amber-400 font-extrabold text-sm uppercase tracking-wider">Formula Factory Problem {stepIndex + 1} of 3</span>
        </div>
        <h3 className="text-xl md:text-2xl font-black text-white">{current.prompt}</h3>
      </div>

      {/* Main Interactive Assembly Board */}
      <div className="w-full max-w-4xl glass-panel-glow rounded-3xl p-6 flex flex-col items-center justify-between gap-6 my-auto">
        {/* Formula Title Card */}
        <div className="px-8 py-3 bg-purple-950/70 border border-amber-400/30 rounded-2xl text-center shadow-lg">
          <span className="text-3xl font-black text-amber-300 tracking-wider">{current.formulaDisplay}</span>
        </div>

        {/* Inputs Placeholders Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.inputs.map((inp) => (
            <div key={inp.key} className="bg-purple-900/40 border border-purple-500/20 p-4 rounded-2xl flex flex-col items-center gap-3">
              <span className="text-sm font-extrabold text-purple-200 uppercase">{inp.name}</span>
              <div className="flex gap-3">
                {inp.options.map((opt) => {
                  const isSelected = selectedVals[inp.key] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectOption(inp.key, opt)}
                      className={`px-5 py-2.5 rounded-xl font-black text-xl transition-all shadow-md active:scale-95 ${
                        isSelected 
                          ? 'bg-amber-400 text-purple-950 border-2 border-amber-300 scale-105 shadow-amber-400/30' 
                          : 'bg-purple-800/80 text-white hover:bg-purple-700'
                      }`}
                    >
                      {inp.key} = {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Step-by-Step Substituted Result Panel */}
        <div className="w-full bg-purple-950/80 border border-cyan-400/30 p-4 rounded-2xl text-center shadow-inner flex flex-col items-center gap-2">
          <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">Step-by-Step Substitution</span>
          <motion.div 
            key={`${stepIndex}-${JSON.stringify(selectedVals)}`}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-black text-cyan-100"
          >
            {current.stepText(selectedVals)}
          </motion.div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="w-full max-w-4xl flex items-center justify-center mt-2">
        <button
          onClick={handleCheck}
          className="btn-primary text-xl px-10 py-4 shadow-2xl flex items-center gap-3 active:scale-95 transition-transform"
        >
          <span>Verify Formula Substitution</span>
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
              <h3 className="text-3xl font-black mb-2">{isCorrect ? 'Formula Mastered!' : 'Check Your Values!'}</h3>
              <p className="text-lg font-semibold">
                {isCorrect 
                  ? `Correctly substituted values into ${current.formulaDisplay}!`
                  : `Ensure all variables match the target instruction!`
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
