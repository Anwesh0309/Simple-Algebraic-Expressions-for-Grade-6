import React, { useState } from 'react';
import { WorldSelectGrid } from '../practice/WorldSelectGrid';
import { QuestionRunner } from '../practice/QuestionRunner';
import { audioManager } from '../../utils/audio';

export function PracticeScreen({
  storeState,
  onRecordAnswer,
  onRecordWorldResult,
  onSelectWorld,
  onResetHearts,
  onPhaseComplete,
  onNext
}) {
  const [activeMode, setActiveMode] = useState('grid'); // 'grid' | 'runner'

  const handleSelectWorld = (worldId) => {
    audioManager.stop();
    onSelectWorld(worldId);
    setActiveMode('runner');
  };

  const handleFinishWorld = (worldId, correctCount) => {
    onRecordWorldResult(worldId, correctCount);
    setActiveMode('grid');
    // Check if at least 3 worlds completed
    const completedCount = Object.values(storeState.worlds).filter(w => w.completed).length;
    if (completedCount >= 1) {
      onPhaseComplete();
    }
  };

  return (
    <div className="w-full h-full">
      {activeMode === 'grid' ? (
        <WorldSelectGrid
          userWorlds={storeState.worlds}
          onSelectWorld={handleSelectWorld}
        />
      ) : (
        <QuestionRunner
          worldId={storeState.activeWorldId}
          sessionSeed={storeState.seed}
          hearts={storeState.hearts}
          currentStreak={storeState.currentStreak}
          totalXP={storeState.totalXP}
          onRecordAnswer={onRecordAnswer}
          onFinishWorld={handleFinishWorld}
          onBackToWorlds={() => setActiveMode('grid')}
          onResetHearts={onResetHearts}
        />
      )}
    </div>
  );
}
