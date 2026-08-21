import React, { useState, useEffect } from 'react';
import { Heart, Flame, Star, ArrowLeft, RotateCcw } from 'lucide-react';
import { generateQuestion } from '../../utils/questionEngine';
import { FeedbackModal } from './FeedbackModal';
import { audioManager } from '../../utils/audio';
import worlds from '../../content/worlds.json';

const DETERMINISTIC_PRACTICE_SEED = 2026;

export function QuestionRunner({
  worldId,
  sessionSeed,
  hearts,
  currentStreak,
  totalXP,
  onRecordAnswer,
  onFinishWorld,
  onBackToWorlds,
  onResetHearts
}) {
  const [qIndex, setQIndex] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const activeWorld = worlds.find(w => w.id === worldId) || { title: "Variable Valley", icon: "⭐" };
  const worldTitleClean = activeWorld.title.replace(/^\d+\.\s*/, '');

  useEffect(() => {
    // Generate deterministic question matching pre-generated ElevenLabs audio
    const q = generateQuestion(worldId, qIndex, DETERMINISTIC_PRACTICE_SEED);
    setCurrentQuestion(q);
    setSelectedOption(null);
    setShowFeedback(false);

    // Play question audio narration
    const phraseId = `${worldId}_q${qIndex}`;
    audioManager.playPhrase(phraseId);

    return () => {
      audioManager.stop();
    };
  }, [worldId, qIndex]);

  if (!currentQuestion) return null;

  const handleSubmit = (option) => {
    audioManager.stop();
    setSelectedOption(option);
    const isCorrect = option === currentQuestion.correctAnswer;
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
    }
    onRecordAnswer(isCorrect);
    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    audioManager.stop();
    setShowFeedback(false);
    if (qIndex < 10 && hearts > 0) {
      setQIndex(prev => prev + 1);
    } else {
      // Finished 10 questions or hearts out
      onFinishWorld(worldId, correctCount);
    }
  };

  // Graceful out of hearts screen
  if (hearts <= 0 && !showFeedback) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="max-w-md w-full glass-panel rounded-3xl p-8 border-red-500/40 bg-[#1b1246]/95 shadow-2xl flex flex-col items-center gap-5">
          <span className="text-6xl animate-bounce">💔</span>
          <h3 className="font-heading font-black text-3xl text-white">Out of Hearts!</h3>
          <p className="font-body font-bold text-sm text-purple-200">
            Don't worry! Practice makes perfect in algebra. Try this world again with 3 fresh hearts!
          </p>
          <button
            onClick={() => {
              audioManager.stop();
              onResetHearts();
              setQIndex(1);
              setCorrectCount(0);
            }}
            className="btn-primary px-8 py-3 text-base font-black flex items-center gap-2 cursor-pointer shadow-amber-500/50"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(((qIndex - 1) / 10) * 100);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 md:p-6 overflow-hidden select-none relative">
      {/* Top Left Navigation Button */}
      <div className="w-full max-w-2xl flex items-center justify-between z-10">
        <button
          onClick={() => {
            audioManager.stop();
            onBackToWorlds();
          }}
          className="px-4 py-1.5 rounded-full bg-purple-900/60 border border-purple-400/40 text-purple-200 font-heading font-black text-xs sm:text-sm hover:bg-purple-800 transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Worlds</span>
        </button>
      </div>

      {/* Header Container: World Name Pill + Stats Row + Progress Bar */}
      <div className="w-full max-w-xl flex flex-col items-center gap-2.5 z-10 -mt-2">
        {/* World Name Pill */}
        <div className="px-7 py-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white font-heading font-black text-base sm:text-lg shadow-[0_0_25px_rgba(244,63,94,0.9)] tracking-wide flex items-center justify-center gap-2.5 border border-pink-400/40">
          <span className="text-xl">{activeWorld.icon || '⭐'}</span>
          <span>{worldTitleClean}</span>
        </div>

        {/* Stats Row: Stars, Hearts, Streak */}
        <div className="w-full flex items-center justify-between px-4">
          {/* XP / Stars Counter */}
          <div className="px-3.5 py-1.5 rounded-full bg-purple-900/60 border border-amber-400/50 text-amber-300 font-heading font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{totalXP}</span>
          </div>

          {/* Hearts Display */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((h) => (
              <Heart
                key={h}
                className={`w-6 h-6 transition-all ${
                  h <= hearts
                    ? 'fill-rose-500 text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.9)]'
                    : 'text-purple-900/60 fill-purple-950/60'
                }`}
              />
            ))}
          </div>

          {/* Streak Counter */}
          <div className="px-3.5 py-1.5 rounded-full bg-purple-900/60 border border-orange-500/50 text-orange-400 font-heading font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md">
            <Flame className="w-4 h-4 fill-current animate-pulse" />
            <span>{currentStreak}x</span>
          </div>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full">
          <div className="flex items-center justify-between text-purple-300 font-heading font-bold text-xs sm:text-sm px-1 mb-1">
            <span>Question {qIndex}/10</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-purple-950/80 border border-purple-500/30 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
              style={{ width: `${Math.max(5, (qIndex / 10) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Question Modal Container */}
      <div className="z-10 max-w-2xl w-full bg-[#1b1246]/95 border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md flex flex-col items-center relative my-auto">
        {/* Concept Rule Pill */}
        <div className="px-5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-black text-xs sm:text-sm uppercase tracking-wider shadow-md mb-4 border border-amber-300">
          ✦ {activeWorld.concept || "ALGEBRA EXPRESSIONS"} ✦
        </div>

        {/* Question Text Box */}
        <div className="w-full bg-[#130b36]/90 border border-purple-500/30 rounded-2xl p-6 text-center shadow-inner mb-5 flex flex-col items-center justify-center min-h-[150px] relative group">
          <h3 className="font-heading font-black text-xl sm:text-2xl md:text-3xl text-white leading-relaxed text-center">
            {currentQuestion.stem}
          </h3>
        </div>

        {/* 4 MCQ Options Grid (2x2 Grid) */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {currentQuestion.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleSubmit(opt)}
              className="w-full py-4.5 px-6 rounded-2xl border transition-all font-heading font-black text-xl sm:text-2xl text-white text-center cursor-pointer bg-[#190f42]/90 border-purple-500/30 hover:bg-purple-900/60 hover:border-cyan-400/50 hover:scale-[1.02] active:scale-98 shadow-md flex items-center justify-center"
            >
              <span>{opt}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Modal Overlay */}
      {showFeedback && (
        <FeedbackModal
          isCorrect={selectedOption === currentQuestion.correctAnswer}
          correctAnswer={currentQuestion.correctAnswer}
          explanation={currentQuestion.explanation}
          onContinue={handleNextQuestion}
        />
      )}
    </div>
  );
}
