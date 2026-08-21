import { useState, useEffect } from 'react';

const STORAGE_KEY = 'algebraquest:progress:v1';

const DEFAULT_STATE = {
  seed: Date.now(),
  totalXP: 0,
  bestStreak: 0,
  currentStreak: 0,
  hearts: 3,
  currentPhase: 'cover', // 'cover', 'wonder', 'story', 'simulate', 'practice', 'reflect'
  activeWorldId: 'w1',
  worlds: {
    w1: { unlocked: true, stars: 0, bestScore: 0, completed: false },
    w2: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w3: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w4: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w5: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w6: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w7: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w8: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w9: { unlocked: false, stars: 0, bestScore: 0, completed: false },
    w10: { unlocked: false, stars: 0, bestScore: 0, completed: false },
  },
  phaseCompletion: {
    wonder: false,
    story: false,
    simulate: false,
    practice: false,
    reflect: false
  },
  reflectionText: ''
};

export function getInitialState() {
  // Always return fresh default state when entering module
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn("Failed to clear localStorage:", e);
  }
  return { ...DEFAULT_STATE, seed: Date.now() };
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save progress to localStorage:", e);
  }
}

export function useProgressStore() {
  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const setPhase = (phase) => {
    setState((prev) => ({ ...prev, currentPhase: phase }));
  };

  const markPhaseComplete = (phase) => {
    setState((prev) => ({
      ...prev,
      phaseCompletion: { ...prev.phaseCompletion, [phase]: true }
    }));
  };

  const addXP = (amount) => {
    setState((prev) => ({
      ...prev,
      totalXP: prev.totalXP + amount
    }));
  };

  const recordAnswer = (isCorrect) => {
    setState((prev) => {
      const newStreak = isCorrect ? prev.currentStreak + 1 : 0;
      const newBest = Math.max(prev.bestStreak, newStreak);
      const newHearts = isCorrect ? prev.hearts : Math.max(0, prev.hearts - 1);
      const addedXP = isCorrect ? 10 + Math.min(newStreak * 2, 10) : 0;

      return {
        ...prev,
        currentStreak: newStreak,
        bestStreak: newBest,
        hearts: newHearts,
        totalXP: prev.totalXP + addedXP
      };
    });
  };

  const resetHearts = () => {
    setState((prev) => ({ ...prev, hearts: 3 }));
  };

  const recordWorldResult = (worldId, correctCount) => {
    setState((prev) => {
      let stars = 0;
      if (correctCount >= 9) stars = 3;
      else if (correctCount >= 7) stars = 2;
      else if (correctCount >= 4) stars = 1;

      const currentWorldNum = parseInt(worldId.replace('w', ''), 10);
      const nextWorldId = `w${currentWorldNum + 1}`;

      const updatedWorlds = {
        ...prev.worlds,
        [worldId]: {
          ...prev.worlds[worldId],
          stars: Math.max(prev.worlds[worldId]?.stars || 0, stars),
          bestScore: Math.max(prev.worlds[worldId]?.bestScore || 0, correctCount),
          completed: true
        }
      };

      // Unlock next world if score >= 4 out of 10
      if (correctCount >= 4 && updatedWorlds[nextWorldId]) {
        updatedWorlds[nextWorldId] = {
          ...updatedWorlds[nextWorldId],
          unlocked: true
        };
      }

      return {
        ...prev,
        worlds: updatedWorlds
      };
    });
  };

  const selectWorld = (worldId) => {
    setState((prev) => ({ ...prev, activeWorldId: worldId, hearts: 3 }));
  };

  const setReflectionText = (text) => {
    setState((prev) => ({ ...prev, reflectionText: text }));
  };

  const resetLessonProgress = () => {
    const newState = { ...DEFAULT_STATE, seed: Date.now() };
    setState(newState);
    saveState(newState);
  };

  return {
    state,
    setPhase,
    markPhaseComplete,
    addXP,
    recordAnswer,
    resetHearts,
    recordWorldResult,
    selectWorld,
    setReflectionText,
    resetLessonProgress
  };
}
