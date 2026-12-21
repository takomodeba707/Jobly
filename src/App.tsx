import { CampusBackdrop } from './components/AssetSlot';
import { Hud } from './components/Hud';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { TitleScreen } from './components/TitleScreen';
import { Level1Problem } from './components/levels/Level1Problem';
import { Level2Clues } from './components/levels/Level2Clues';
import { Level3Filters } from './components/levels/Level3Filters';
import { Level4Comparison } from './components/levels/Level4Comparison';
import { Level5Channels } from './components/levels/Level5Channels';
import { Level6Balance } from './components/levels/Level6Balance';
import { Level7Finale } from './components/levels/Level7Finale';
import { LEVELS } from './config/levels';
import { useGameSession } from './state/useGameSession';
import { playSound } from './utils/sound';

export default function App() {
  const {
    state,
    screen,
    completionModalLevel,
    startGame,
    goToTitle,
    goToLevel,
    toggleLevel1Conflict,
    setLevel1Choice,
    addLevel2Clue,
    addLevel3Filter,
    resetLevel3,
    addLevel4Advantage,
    addLevel4Competitor,
    toggleLevel5Channel,
    setLevel5ChannelBudget,
    setLevel6Revenue,
    setLevel6Expense,
    setLevel7GrantItem,
    resetLevel7,
    completeLevel,
    dismissCompletionModal,
    advanceFromCompletion,
    toggleMute,
    resetProgress,
  } = useGameSession();

  const currentConfig =
    LEVELS.find((lvl) => lvl.id === state.currentLevel) ?? LEVELS[0];

  const handleStart = () => {
    playSound('click', state.muted);
    startGame();
  };

  const handleSelectLevel = (levelId: number) => {
    playSound('click', state.muted);
    goToLevel(levelId);
  };

  if (screen === 'title') {
    return (
      <TitleScreen
        xp={state.xp}
        currentLevel={state.currentLevel}
        completedCount={state.completedLevels.length}
        onStart={handleStart}
      />
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip lg:h-screen lg:overflow-hidden">
      <CampusBackdrop sceneMode="stage" background={currentConfig.background} />

      <Hud
        currentLevel={state.currentLevel}
        unlockedLevel={state.unlockedLevel}
        completedLevels={state.completedLevels}
        xp={state.xp}
        muted={state.muted}
        onSelectLevel={handleSelectLevel}
        onGoHome={() => {
          playSound('click', state.muted);
          goToTitle();
        }}
        onToggleMute={toggleMute}
        onReset={() => {
          playSound('click', state.muted);
          resetProgress();
        }}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-3 pt-32 pb-8 sm:px-5 sm:pt-24 sm:pb-6 lg:pt-20">
        {currentConfig.id === 1 && (
          <Level1Problem
            config={currentConfig}
            markedConflicts={state.level1Conflicts}
            selectedChoice={state.level1Choice}
            completed={state.completedLevels.includes(1)}
            muted={state.muted}
            onMarkConflict={toggleLevel1Conflict}
            onSelectChoice={setLevel1Choice}
            onComplete={() => completeLevel(1)}
            onNextLevel={() => handleSelectLevel(2)}
          />
        )}

        {currentConfig.id === 2 && (
          <Level2Clues
            config={currentConfig}
            collectedClues={state.level2Clues}
            completed={state.completedLevels.includes(2)}
            muted={state.muted}
            onCollectClue={addLevel2Clue}
            onComplete={() => completeLevel(2)}
            onNextLevel={() => handleSelectLevel(3)}
          />
        )}

        {currentConfig.id === 3 && (
          <Level3Filters
            config={currentConfig}
            activeFilters={state.level3Filters}
            completed={state.completedLevels.includes(3)}
            muted={state.muted}
            onActivateFilter={addLevel3Filter}
            onResetFilters={resetLevel3}
            onComplete={() => completeLevel(3)}
            onNextLevel={() => handleSelectLevel(4)}
          />
        )}

        {currentConfig.id === 4 && (
          <Level4Comparison
            config={currentConfig}
            selectedAdvantages={state.level4Advantages}
            selectedCompetitors={state.level4Competitors}
            completed={state.completedLevels.includes(4)}
            muted={state.muted}
            onAddAdvantage={addLevel4Advantage}
            onAddCompetitor={addLevel4Competitor}
            onComplete={() => completeLevel(4)}
            onNextLevel={() => handleSelectLevel(5)}
          />
        )}

        {currentConfig.id === 5 && (
          <Level5Channels
            config={currentConfig}
            selectedChannels={state.level5Channels}
            budget={state.level5Budget}
            completed={state.completedLevels.includes(5)}
            muted={state.muted}
            onToggleChannel={toggleLevel5Channel}
            onChangeBudget={setLevel5ChannelBudget}
            onComplete={() => completeLevel(5)}
            onNextLevel={() => handleSelectLevel(6)}
          />
        )}

        {currentConfig.id === 6 && (
          <Level6Balance
            config={currentConfig}
            revenueWeight={state.level6Revenue}
            expenseWeights={state.level6Expenses}
            completed={state.completedLevels.includes(6)}
            muted={state.muted}
            onChangeRevenue={setLevel6Revenue}
            onChangeExpense={setLevel6Expense}
            onComplete={() => completeLevel(6)}
            onNextLevel={() => handleSelectLevel(7)}
          />
        )}

        {currentConfig.id === 7 && (
          <Level7Finale
            config={currentConfig}
            values={state.level7Grant}
            totalXp={state.xp}
            completed={state.completedLevels.includes(7)}
            muted={state.muted}
            onChangeSlider={setLevel7GrantItem}
            onResetLevel={resetLevel7}
            onComplete={() => completeLevel(7)}
            onOpenSummary={() => completeLevel(7)}
          />
        )}
      </main>

      {completionModalLevel !== null && (
        <LevelCompleteModal
          levelId={completionModalLevel}
          totalXp={state.xp}
          completedCount={state.completedLevels.length}
          onNext={() => {
            playSound('click', state.muted);
            advanceFromCompletion();
          }}
          onStay={() => {
            playSound('click', state.muted);
            dismissCompletionModal();
          }}
          onRestartAll={() => {
            playSound('click', state.muted);
            resetProgress();
          }}
        />
      )}
    </div>
  );
}
