import React, { useEffect } from 'react';
import { useProgressStore } from './utils/progressStore';
import { PhaseNav } from './components/shell/PhaseNav';
import { CoverScreen } from './components/phases/CoverScreen';
import { WonderScreen } from './components/phases/WonderScreen';
import { StoryScreen } from './components/phases/StoryScreen';
import { SimulateScreen } from './components/phases/SimulateScreen';
import { PracticeScreen } from './components/phases/PracticeScreen';
import { ReflectScreen } from './components/phases/ReflectScreen';

export default function App() {
  const {
    state,
    setPhase,
    markPhaseComplete,
    recordAnswer,
    resetHearts,
    recordWorldResult,
    selectWorld,
    setReflectionText,
    resetLessonProgress
  } = useProgressStore();

  // Reset module state whenever the user enters the app/module
  useEffect(() => {
    resetLessonProgress();
  }, []);

  return (
    <div className="w-screen h-screen h-[100dvh] flex flex-col overflow-hidden bg-transparent text-white select-none">
      {/* Top Capsule Nav Header (Hidden on Cover / Intro Phase) */}
      {state.currentPhase !== 'cover' && (
        <PhaseNav
          currentPhase={state.currentPhase}
          setPhase={setPhase}
          phaseCompletion={state.phaseCompletion}
          onReset={resetLessonProgress}
        />
      )}

      {/* Main Single-Viewport Phase Container */}
      <main className="flex-1 w-full h-full overflow-hidden relative flex flex-col items-center justify-center">
        {state.currentPhase === 'cover' && (
          <CoverScreen
            onStart={() => {
              resetLessonProgress();
              setPhase('wonder');
            }}
          />
        )}

        {state.currentPhase === 'wonder' && (
          <WonderScreen
            onNext={() => {
              markPhaseComplete('wonder');
              setPhase('story');
            }}
          />
        )}

        {state.currentPhase === 'story' && (
          <StoryScreen
            onNext={() => {
              markPhaseComplete('story');
              setPhase('simulate');
            }}
          />
        )}

        {state.currentPhase === 'simulate' && (
          <SimulateScreen
            onNext={() => {
              markPhaseComplete('simulate');
              setPhase('practice');
            }}
            onPhaseComplete={() => markPhaseComplete('simulate')}
          />
        )}

        {state.currentPhase === 'practice' && (
          <PracticeScreen
            storeState={state}
            onRecordAnswer={recordAnswer}
            onRecordWorldResult={recordWorldResult}
            onSelectWorld={selectWorld}
            onResetHearts={resetHearts}
            onPhaseComplete={() => markPhaseComplete('practice')}
            onNext={() => {
              markPhaseComplete('practice');
              setPhase('reflect');
            }}
          />
        )}

        {state.currentPhase === 'reflect' && (
          <ReflectScreen
            storeState={state}
            onSetReflectionText={(txt) => {
              setReflectionText(txt);
              markPhaseComplete('reflect');
            }}
            onResetLesson={resetLessonProgress}
          />
        )}
      </main>
    </div>
  );
}
