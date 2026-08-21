import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RefreshCw, ChevronRight, Lock } from 'lucide-react';
import { audioManager } from '../../utils/audio';

const TARGETS = [
  { id: 1, expr: "4x", varName: "x", targetVal: 6, expected: 24, text: "Set x = 6. Substitute x into 4x to calculate the vault total!", audioId: "sim_st1_target1", min: 1, max: 10 },
  { id: 2, expr: "x + 7", varName: "x", targetVal: 5, expected: 12, text: "Set x = 5. Substitute x into x + 7 to find the vault total!", audioId: "sim_st1_target2", min: 1, max: 10 },
  { id: 3, expr: "20 / x", varName: "x", targetVal: 4, expected: 5, text: "Set x = 4. Substitute x into 20 / x to unlock the vault!", audioId: "sim_st1_target3", min: 1, max: 10 }
];

export function ValueVaultStation({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [valX, setValX] = useState(3);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const current = TARGETS[stepIndex];

  // Calculate current expression value
  const computeValue = (val) => {
    if (current.expr === "4x") return 4 * val;
    if (current.expr === "x + 7") return val + 7;
    if (current.expr === "20 / x") return Math.floor(20 / val);
    return val;
  };

  const currentComputed = computeValue(valX);

  const handleCheck = () => {
    if (valX === current.targetVal) {
      setIsCorrect(true);
      setShowFeedback(true);
      audioManager.playPhrase('feedback_correct');
      setTimeout(() => {
        setShowFeedback(false);
        if (stepIndex < TARGETS.length - 1) {
          setStepIndex(stepIndex + 1);
          setValX(3);
          audioManager.playPhrase(TARGETS[stepIndex + 1].audioId);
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

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 relative overflow-hidden">
      {/* Header & Target Instruction */}
      <div className="w-full max-w-4xl text-center mb-2">
        <div className="inline-flex items-center gap-2 bg-purple-900/60 border border-purple-400/40 px-4 py-1.5 rounded-full mb-2">
          <span className="text-amber-400 font-extrabold text-sm uppercase tracking-wider">Vault Problem {stepIndex + 1} of 3</span>
        </div>
        <h3 className="text-xl md:text-2xl font-black text-white">{current.text}</h3>
      </div>

      {/* Main Interactive Sandbox Panel */}
      <div className="w-full max-w-4xl glass-panel-glow rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 my-auto">
        {/* Left: Value Control Slider / Buttons */}
        <div className="w-full md:w-1/2 flex flex-col items-center gap-4 bg-purple-950/50 p-5 rounded-2xl border border-purple-500/20">
          <span className="text-sm font-extrabold text-purple-300 uppercase tracking-widest">Adjust Variable x</span>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setValX(Math.max(current.min, valX - 1))}
              className="w-12 h-12 rounded-2xl bg-purple-800 hover:bg-purple-700 text-white font-black text-2xl shadow-lg active:scale-95 transition-all"
            >-</button>
            
            <div className="px-6 py-3 bg-amber-500/20 border-2 border-amber-400 rounded-2xl text-amber-300 font-black text-3xl min-w-[90px] text-center shadow-inner">
              x = {valX}
            </div>

            <button 
              onClick={() => setValX(Math.min(current.max, valX + 1))}
              className="w-12 h-12 rounded-2xl bg-purple-800 hover:bg-purple-700 text-white font-black text-2xl shadow-lg active:scale-95 transition-all"
            >+</button>
          </div>

          <input 
            type="range" 
            min={current.min} 
            max={current.max} 
            value={valX} 
            onChange={(e) => setValX(Number(e.target.value))}
            className="w-full h-3 bg-purple-900 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
        </div>

        {/* Right: Live Visual Bar Model & Result */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-5 bg-purple-900/40 rounded-2xl border border-purple-400/20 min-h-[160px]">
          <span className="text-sm font-extrabold text-cyan-300 uppercase tracking-widest mb-2">Live Expression Evaluation</span>
          
          <div className="text-3xl font-black text-white mb-3">
            <span className="text-purple-300">{current.expr}</span>
            <span className="text-gray-400 mx-2 font-light">→</span>
            <span className="text-amber-400">
              {current.expr === "4x" && `4 × ${valX}`}
              {current.expr === "x + 7" && `${valX} + 7`}
              {current.expr === "20 / x" && `20 ÷ ${valX}`}
            </span>
          </div>

          <div className="flex items-center gap-3 bg-black/30 px-6 py-2.5 rounded-xl border border-amber-400/30">
            <span className="text-lg font-bold text-gray-300">Vault Output =</span>
            <motion.span 
              key={currentComputed}
              initial={{ scale: 1.3, color: "#f5b301" }}
              animate={{ scale: 1, color: "#ffffff" }}
              className="text-4xl font-black text-white"
            >
              {currentComputed}
            </motion.span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="w-full max-w-4xl flex items-center justify-center mt-2">
        <button
          onClick={handleCheck}
          className="btn-primary text-xl px-10 py-4 shadow-2xl flex items-center gap-3 active:scale-95 transition-transform"
        >
          <span>Check Substitution</span>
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
              <h3 className="text-3xl font-black mb-2">{isCorrect ? 'Spot On!' : 'Try Again!'}</h3>
              <p className="text-lg font-semibold">
                {isCorrect 
                  ? `Substituted x = ${valX} into ${current.expr} = ${currentComputed}!`
                  : `Set x = ${current.targetVal} to unlock the target!`
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
