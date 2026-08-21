import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, MoveRight, RotateCcw } from 'lucide-react';
import { audioManager } from '../../utils/audio';
import { FeedbackModal } from '../practice/FeedbackModal';

export function TermSorterStation({ onStationComplete }) {
  const [problemIndex, setProblemIndex] = useState(0);
  const [cards, setCards] = useState([]);
  const [variableBin, setVariableBin] = useState([]);
  const [constantBin, setConstantBin] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrectCheck, setIsCorrectCheck] = useState(false);
  const [feedbackExplanation, setFeedbackExplanation] = useState('');

  const targets = [
    {
      expr: "3x + 4 + 2x + 1",
      simplified: "5x + 5",
      cards: [
        { id: 1, text: "3x", type: "var" },
        { id: 2, text: "4", type: "const" },
        { id: 3, text: "2x", type: "var" },
        { id: 4, text: "1", type: "const" },
      ],
      audioId: "sim_st3_target1"
    },
    {
      expr: "4a + 6 + 2a + 3",
      simplified: "6a + 9",
      cards: [
        { id: 1, text: "4a", type: "var" },
        { id: 2, text: "6", type: "const" },
        { id: 3, text: "2a", type: "var" },
        { id: 4, text: "3", type: "const" },
      ],
      audioId: "sim_st3_target2"
    },
    {
      expr: "5y + 2 + 3y + 7",
      simplified: "8y + 9",
      cards: [
        { id: 1, text: "5y", type: "var" },
        { id: 2, text: "2", type: "const" },
        { id: 3, text: "3y", type: "var" },
        { id: 4, text: "7", type: "const" },
      ],
      audioId: "sim_st3_target3"
    }
  ];

  const current = targets[problemIndex];

  useEffect(() => {
    audioManager.playPhrase(current.audioId);
    setCards(current.cards);
    setVariableBin([]);
    setConstantBin([]);
    setIsSuccess(false);
    setShowFeedback(false);
  }, [problemIndex]);

  const handleCardClick = (card) => {
    // Move card into matching bin
    setCards(prev => prev.filter(c => c.id !== card.id));
    if (card.type === 'var') {
      setVariableBin(prev => [...prev, card]);
    } else {
      setConstantBin(prev => [...prev, card]);
    }
  };

  const handleRemoveFromVarBin = (card) => {
    setVariableBin(prev => prev.filter(c => c.id !== card.id));
    setCards(prev => [...prev, card]);
  };

  const handleRemoveFromConstBin = (card) => {
    setConstantBin(prev => prev.filter(c => c.id !== card.id));
    setCards(prev => [...prev, card]);
  };

  const handleResetCards = () => {
    setCards(current.cards);
    setVariableBin([]);
    setConstantBin([]);
  };

  const handleCheck = () => {
    const totalPlaced = variableBin.length + constantBin.length;
    const allPlaced = totalPlaced === current.cards.length;
    const varCorrect = variableBin.every(c => c.type === 'var');
    const constCorrect = constantBin.every(c => c.type === 'const');
    const correct = allPlaced && varCorrect && constCorrect;

    setIsCorrectCheck(correct);
    if (correct) {
      setIsSuccess(true);
      setFeedbackExplanation(`Spot on! ${current.expr} simplifies cleanly to ${current.simplified}!`);
    } else {
      setFeedbackExplanation(`Not quite! Sort all variable terms into the variable bin and numbers into the constant bin.`);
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
            Station 3: Term Sorter (Combining Like Terms)
          </h3>
          <p className="font-body font-bold text-xs sm:text-sm text-purple-200">
            Sort terms into variable and constant bins to simplify expressions.
          </p>
        </div>
        <div className="px-3.5 py-1.5 rounded-full bg-green-400/20 border border-green-400/50 text-green-300 font-heading font-black text-xs sm:text-sm shrink-0">
          Target {problemIndex + 1} of 3
        </div>
      </div>

      {/* Target Expression Card */}
      <div className="glass-panel p-3.5 rounded-2xl border-green-400/30 flex items-center justify-between bg-purple-950/40 my-2">
        <span className="font-heading font-black text-sm sm:text-base text-purple-300">Target to Simplify:</span>
        <div className="flex items-center gap-3">
          <span className="font-heading font-black text-2xl sm:text-3xl text-slate-200">{current.expr}</span>
          <MoveRight className="w-6 h-6 text-green-400" />
          <span className="font-heading font-black text-3xl sm:text-4xl text-green-400 drop-shadow-[0_0_12px_rgba(74,222,128,0.6)]">
            {isSuccess ? current.simplified : "??"}
          </span>
        </div>
      </div>

      {/* Unsorted Cards Row */}
      <div className="flex items-center justify-center gap-3 py-2 min-h-[55px]">
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 border border-amber-300 text-slate-950 font-heading font-black text-lg sm:text-xl shadow-lg hover:scale-105 transition-transform animate-pop-in cursor-pointer"
          >
            {card.text}
          </button>
        ))}
        {cards.length === 0 && (
          <span className="font-body font-bold text-sm text-green-400">
            All term cards sorted into like-term bins!
          </span>
        )}
      </div>

      {/* Bins Workspace */}
      <div className="grid grid-cols-2 gap-4">
        {/* Variable Bin */}
        <div className="glass-panel rounded-2xl p-3.5 border-purple-500/30 bg-purple-950/60 min-h-[110px] flex flex-col justify-between">
          <span className="font-heading font-black text-xs sm:text-sm text-purple-300 border-b border-purple-500/30 pb-1">
            🔤 Variable Terms Bin (tap card to remove)
          </span>
          <div className="flex flex-wrap gap-2 py-2">
            {variableBin.map(c => (
              <button
                key={c.id}
                onClick={() => handleRemoveFromVarBin(c)}
                className="px-4 py-2 rounded-lg bg-purple-600 text-white font-heading font-black text-sm sm:text-base cursor-pointer hover:bg-purple-700"
                title="Tap to return card"
              >
                {c.text} ×
              </button>
            ))}
          </div>
        </div>

        {/* Constant Bin */}
        <div className="glass-panel rounded-2xl p-3.5 border-amber-500/30 bg-purple-950/60 min-h-[110px] flex flex-col justify-between">
          <span className="font-heading font-black text-xs sm:text-sm text-amber-300 border-b border-amber-500/30 pb-1">
            🔢 Constants / Numbers Bin (tap card to remove)
          </span>
          <div className="flex flex-wrap gap-2 py-2">
            {constantBin.map(c => (
              <button
                key={c.id}
                onClick={() => handleRemoveFromConstBin(c)}
                className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-heading font-black text-sm sm:text-base cursor-pointer hover:bg-amber-400"
                title="Tap to return card"
              >
                {c.text} ×
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between gap-3 mt-2">
        <button
          onClick={handleResetCards}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-amber-300 flex items-center gap-1.5 font-heading font-bold text-xs cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Cards</span>
        </button>

        <button
          onClick={handleCheck}
          className="btn-primary px-6 py-2.5 text-sm md:text-base font-black flex items-center gap-2 cursor-pointer shadow-amber-500/50"
        >
          {isSuccess ? <CheckCircle2 className="w-5 h-5 text-slate-950" /> : <Sparkles className="w-5 h-5" />}
          <span>Simplify & Check</span>
        </button>
      </div>

      {/* 1-Second Auto-Advancing Practice Phase Popup */}
      {showFeedback && (
        <FeedbackModal
          isCorrect={isCorrectCheck}
          correctAnswer={current.simplified}
          explanation={feedbackExplanation}
          onContinue={handleFeedbackContinue}
        />
      )}
    </div>
  );
}
