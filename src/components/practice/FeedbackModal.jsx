import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { audioManager } from '../../utils/audio';

export function FeedbackModal({ isCorrect, correctAnswer, explanation, onContinue }) {
  useEffect(() => {
    if (isCorrect) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
      audioManager.playPhrase('feedback_correct');
    } else {
      audioManager.playPhrase('feedback_incorrect');
    }

    // Automatically switch to the next question after 1 second (1000ms)
    const timer = setTimeout(() => {
      onContinue();
    }, 1000);

    return () => {
      clearTimeout(timer);
      audioManager.stop();
    };
  }, [isCorrect, onContinue]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in select-none">
      <div
        className={`max-w-sm w-full rounded-3xl p-6 sm:p-7 text-center shadow-2xl flex flex-col items-center justify-center transition-all animate-pop-in ${
          isCorrect
            ? 'bg-[#38a149] text-white border border-green-300/30 shadow-green-600/30'
            : 'bg-[#d9383a] text-white border border-red-300/30 shadow-red-600/30'
        }`}
      >
        {/* Emoji Icon */}
        <div className="text-5xl sm:text-6xl mb-2 animate-bounce">
          {isCorrect ? '🎉' : '🥺'}
        </div>

        {/* Title */}
        <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2 tracking-tight">
          {isCorrect ? 'Correct! 🎉' : 'Not quite!'}
        </h3>

        {/* Explanation / Solution */}
        <p className="font-body font-bold text-sm sm:text-base text-white/95 leading-relaxed">
          {explanation || (isCorrect ? `Correct answer is ${correctAnswer}` : `The correct answer is: ${correctAnswer}`)}
        </p>
      </div>
    </div>
  );
}
