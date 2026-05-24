import React, { useState } from 'react';
import { GameConfig, GameType, GameDifficulty } from '../types';
import { ChevronLeft, Trophy, Play, BarChart, X } from 'lucide-react';
import GameSceneBackground from '../components/GameSceneBackground';
import Button from '../components/Button';
// Import games for tutorial mode rendering
import StroopGame from '../games/StroopGame';
import NBackGame from '../games/NBackGame';
import TaskSwitchGame from '../games/TaskSwitchGame';
// New imports
import GoNoGoGame from '../games/GoNoGoGame';
import VisualSearchGame from '../games/VisualSearchGame';
import CorsiBlockGame from '../games/CorsiBlockGame';
import MentalRotationGame from '../games/MentalRotationGame';
import TrailMakingGame from '../games/TrailMakingGame';

interface GameIntroProps {
  game: GameConfig;
  onStart: (difficulty: GameDifficulty) => void;
  onBack: () => void;
  initialMode?: 'cover' | 'difficulty';
  embeddedHeight?: number;
}

const GameIntro: React.FC<GameIntroProps> = ({ game, onStart, onBack, initialMode = 'cover', embeddedHeight }) => {
  // mode flow: 'cover' -> 'tutorial' -> 'complete' -> 'difficulty'
  const [mode, setMode] = useState<'cover' | 'tutorial' | 'complete' | 'difficulty'>(initialMode);
  const containerHeight = embeddedHeight ?? '100dvh';

  const handleStartTutorial = () => {
    setMode('tutorial');
  };

  const handleTutorialComplete = () => {
    setMode('complete');
  };

  const handleProceedToDifficulty = () => {
    setMode('difficulty');
  };

  const renderTutorialGame = () => {
    const commonProps = {
      isTutorial: true,
      onTutorialPass: handleTutorialComplete,
      // Mock handlers for tutorial
      onScoreUpdate: () => { },
      onCorrect: () => { },
      onWrong: () => { },
      onGameOver: () => { },
      difficulty: GameDifficulty.EASY
    };

    switch (game.id) {
      case GameType.STROOP:
        return <StroopGame {...commonProps} />;
      case GameType.N_BACK:
        return <NBackGame {...commonProps} />;
      case GameType.TASK_SWITCH:
        return <TaskSwitchGame {...commonProps} />;
      case GameType.GO_NO_GO:
        return <GoNoGoGame {...commonProps} />;
      case GameType.VISUAL_SEARCH:
        return <VisualSearchGame {...commonProps} />;
      case GameType.CORSI_BLOCK:
        return <CorsiBlockGame {...commonProps} />;
      case GameType.MENTAL_ROTATION:
        return <MentalRotationGame {...commonProps} />;
      case GameType.TRAIL_MAKING:
        return <TrailMakingGame {...commonProps} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white/80">
            <h3 className="text-2xl font-bold mb-4">教学模式</h3>
            <p className="mb-8">点击继续开始。</p>
            <Button onClick={handleTutorialComplete}>继续</Button>
          </div>
        );
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden font-sans"
      style={{ height: containerHeight, minHeight: containerHeight }}
    >

      {/* Global Background */}
      <div className="absolute inset-0 z-0">
        <GameSceneBackground gameType={game.id} />
      </div>

      {/* Mode 1: Cover Screen */}
      {mode === 'cover' && (
        <div className="absolute inset-0 z-30 bg-black/40 flex flex-col items-center justify-center px-4 py-8 md:py-10 animate-fade-in-up">

          <button
            onClick={onBack}
            className="absolute top-6 left-6 text-white hover:text-orange-400 flex items-center gap-1 font-bold transition-colors"
          >
            <ChevronLeft size={32} strokeWidth={3} />
            <span className="text-xl">返回</span>
          </button>

          <div className="text-center px-4 z-40 max-w-5xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] mb-4">
              {game.title}
            </h1>
            <h2 className="text-2xl md:text-3xl text-white font-medium drop-shadow-md">
              {game.description}
            </h2>
          </div>

          {/* Buttons Area */}
          <div className="mt-10 z-40 flex flex-col items-center gap-5 md:gap-6">
            <button
              onClick={handleStartTutorial}
              className="bg-[#F57C00] hover:bg-[#EF6C00] text-white text-3xl font-bold py-5 px-20 rounded-2xl shadow-[0_6px_0_#E65100] active:shadow-none active:translate-y-[6px] border-4 border-white transition-all flex items-center gap-3 transform hover:scale-105"
            >
              <span>▶</span>
              <span>试玩教学</span>
            </button>
            
            <button
              onClick={handleProceedToDifficulty}
              className="bg-white/20 hover:bg-white/30 text-white text-xl font-bold py-3 px-12 rounded-xl backdrop-blur-md border-2 border-white/50 transition-all hover:scale-105 active:scale-95"
            >
              跳过教学，直接开始
            </button>

            <p className="text-white text-center text-lg font-medium opacity-90">如果您已经熟悉规则，可以直接开始训练</p>
          </div>
        </div>
      )}

      {/* Mode 2: Interactive Tutorial Overlay - Uses Flex Column to avoid overlap */}
      {mode === 'tutorial' && (
        <div className="absolute inset-0 z-20 flex flex-col">
          {/* Banner - Fixed height, stacked properly */}
          <div className="bg-[#7B1FA2] text-white p-3 text-center shadow-lg z-50 animate-bounce-short shrink-0 relative">
            <span className="font-bold text-base md:text-xl">教学模式：请按照屏幕提示进行操作</span>
            <button
              onClick={() => setMode('cover')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded-full transition-colors"
              aria-label="退出教程"
            >
              <X size={24} />
            </button>
          </div>

          {/* Game Area - Takes remaining space */}
          <div className="flex-1 relative w-full overflow-hidden">
            {/* Darken background slightly to focus attention */}
            <div className="absolute inset-0 bg-black/50 pointer-events-none z-0"></div>

            {/* Render the Game */}
            <div className="absolute inset-0 z-10 overflow-y-auto">
              {renderTutorialGame()}
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Tutorial Complete (Encouragement) */}
      {mode === 'complete' && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 animate-fade-in-up">
          <div className="bg-white rounded-3xl p-8 md:p-12 text-center max-w-lg w-full shadow-2xl border-t-8 border-green-500">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
              <Trophy size={48} fill="currentColor" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">太棒了，您已经学会了！</h2>
            <p className="text-gray-500 text-lg mb-8">
              刚才只是热身，现在准备好挑战正式游戏了吗？
            </p>
            <Button onClick={handleProceedToDifficulty} fullWidth size="xl">
              下一步：选择难度
            </Button>
          </div>
        </div>
      )}

      {/* Mode 4: Difficulty Selection */}
      {mode === 'difficulty' && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-6 md:p-10 max-w-2xl w-full shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">请选择游戏难度</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Easy Mode */}
              <button
                onClick={() => onStart(GameDifficulty.EASY)}
                className="flex flex-col items-center p-8 bg-green-50 border-4 border-green-200 rounded-3xl hover:bg-green-100 hover:scale-105 transition-all group"
              >
                <div className="bg-white p-4 rounded-full shadow-md mb-4 text-green-500 group-hover:text-green-600">
                  <Play size={40} fill="currentColor" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">简单模式</h3>
                <p className="text-gray-500 text-center">速度较慢，适合初学者<br />时长：45秒</p>
              </button>

              {/* Hard Mode */}
              <button
                onClick={() => onStart(GameDifficulty.HARD)}
                className="flex flex-col items-center p-8 bg-orange-50 border-4 border-orange-200 rounded-3xl hover:bg-orange-100 hover:scale-105 transition-all group"
              >
                <div className="bg-white p-4 rounded-full shadow-md mb-4 text-orange-500 group-hover:text-orange-600">
                  <BarChart size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">挑战模式</h3>
                <p className="text-gray-500 text-center">速度更快，更有挑战性<br />时长：60秒</p>
              </button>
            </div>

            <div className="mt-8 text-center">
              <button onClick={onBack} className="text-gray-400 font-bold hover:text-gray-600">返回主菜单</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default GameIntro;