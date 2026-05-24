import React, { useState, useEffect, useRef } from 'react';
import { GameDifficulty, GameType } from '../types';
import StroopGame from '../games/StroopGame';
import NBackGame from '../games/NBackGame';
import TaskSwitchGame from '../games/TaskSwitchGame';
// New Imports
import GoNoGoGame from '../games/GoNoGoGame';
import VisualSearchGame from '../games/VisualSearchGame';
import CorsiBlockGame from '../games/CorsiBlockGame';
import MentalRotationGame from '../games/MentalRotationGame';
import TrailMakingGame from '../games/TrailMakingGame';

import GameSceneBackground from '../components/GameSceneBackground';
import { X, Clock, Pause, Play, Home, RotateCcw } from 'lucide-react';

interface GameEngineProps {
  gameType: GameType;
  difficulty: GameDifficulty;
  onFinish: (score: number, correctCount: number, total: number) => void;
  onExit: () => void;
}

const GameEngine: React.FC<GameEngineProps> = ({ gameType, difficulty, onFinish, onExit }) => {
  // Set duration based on difficulty: Easy = 45s, Hard = 60s
  const initialDuration = difficulty === GameDifficulty.EASY ? 45 : 60;
  
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<{ id: number, value: number, x: number, y: number } | null>(null);
  
  // Use ref to clear interval
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stageViewportRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 1366, height: 768 });
  const GAME_STAGE_MAX_WIDTH = 1366;
  const GAME_STAGE_MAX_HEIGHT = 768;
  const GAME_STAGE_RATIO = GAME_STAGE_MAX_WIDTH / GAME_STAGE_MAX_HEIGHT;

  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          // Wait a tick to ensure UI renders 0 then finish
          setTimeout(() => onFinish(score, correctCount, totalCount), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [onFinish, score, correctCount, totalCount, isPaused]);

  const handleScoreUpdate = (points: number, event?: React.MouseEvent | React.TouchEvnet | { x: number, y: number }) => {
    setScore(prev => Math.max(0, prev + points));
    
    // 飘字反馈逻辑
    if (event) {
      const x = 'clientX' in event ? event.clientX : (event as any).x || window.innerWidth / 2;
      const y = 'clientY' in event ? event.clientY : (event as any).y || window.innerHeight / 2;
      
      const id = Date.now();
      setLastFeedback({ id, value: points, x, y });
      setTimeout(() => {
        setLastFeedback(prev => prev?.id === id ? null : prev);
      }, 1000);
    }
  };

  const handleCorrect = (e?: any) => {
    setCorrectCount(prev => prev + 1);
    setTotalCount(prev => prev + 1);
    handleScoreUpdate(10, e);
  };
  
  const handleWrong = (e?: any) => {
    setTotalCount(prev => prev + 1);
    handleScoreUpdate(-5, e);
  };

  const handleForceGameOver = () => {
      onFinish(score, correctCount, totalCount);
  };

  const togglePause = () => {
    setIsPaused(prev => !prev);
  };

  useEffect(() => {
    const el = stageViewportRef.current;
    if (!el) return;

    const updateStageSize = () => {
      const rect = el.getBoundingClientRect();
      const availableWidth = Math.max(rect.width - 12, 320);
      const availableHeight = Math.max(rect.height - 12, 260);
      const widthByHeight = availableHeight * GAME_STAGE_RATIO;
      const finalWidth = Math.min(availableWidth, GAME_STAGE_MAX_WIDTH, widthByHeight);
      const finalHeight = finalWidth / GAME_STAGE_RATIO;
      if (Number.isFinite(finalWidth) && Number.isFinite(finalHeight) && finalWidth > 0 && finalHeight > 0) {
        setStageSize({ width: finalWidth, height: finalHeight });
      }
    };

    updateStageSize();
    const ro = new ResizeObserver(updateStageSize);
    ro.observe(el);
    window.addEventListener('resize', updateStageSize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateStageSize);
    };
  }, []);

  const renderGame = () => {
    const commonProps = {
      difficulty,
      onScoreUpdate: handleScoreUpdate,
      onCorrect: handleCorrect,
      onWrong: handleWrong
    };

    switch (gameType) {
      case GameType.STROOP:
        return <StroopGame {...commonProps} />;
      case GameType.N_BACK:
        return <NBackGame {...commonProps} />;
      case GameType.TASK_SWITCH:
        return <TaskSwitchGame {...commonProps} onGameOver={handleForceGameOver} />;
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
        return <div>Unknown Game</div>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* 1. Scene Background (covers entire game area) */}
      <GameSceneBackground
        gameType={gameType}
        className="z-0"
        variant={[GameType.CORSI_BLOCK, GameType.STROOP].includes(gameType) ? 'game' : 'cover'}
      />

      {/* 3. Game Content Container */}
      <div className="absolute inset-0 z-20 flex flex-col">
        
        {/* Floating Header */}
        <div className="px-3 md:px-4 py-2.5 md:py-3 flex justify-between items-start gap-3">
          <div className="flex flex-col gap-2">
             {/* Timer Pill */}
             <div className={`
               backdrop-blur-sm px-3 py-1.5 rounded-2xl font-bold flex items-center gap-2 text-base md:text-xl shadow-lg border-2 border-white/50 w-fit transition-colors
               ${timeLeft <= 10 ? 'bg-red-500 text-white animate-pulse' : 'bg-white/90 text-[#7B1FA2]'}
             `}>
               <Clock size={20} />
               <span className="font-mono text-xl md:text-2xl">{timeLeft}s</span>
             </div>
             {/* Score */}
             <div className="text-white font-black text-lg md:text-2xl drop-shadow-md ml-1">
               {score} 分
             </div>
          </div>
          
          <div className="flex gap-3">
             {/* Pause Button */}
             <button 
               onClick={togglePause}
               className="bg-yellow-400 hover:bg-yellow-500 text-white p-2.5 md:p-3 rounded-full shadow-lg border-2 border-white/30 transition-transform active:scale-95"
             >
               <Pause size={28} fill="currentColor" />
             </button>

             {/* Home/Exit Button */}
             <button 
               onClick={onExit}
               className="bg-red-500 hover:bg-red-600 text-white p-2.5 md:p-3 rounded-full shadow-lg border-2 border-white/30 transition-transform active:scale-95"
             >
               <Home size={28} />
             </button>
          </div>
        </div>

        {/* Scaled Game Stage */}
        <div className="flex-1 min-h-0 w-full px-2 pb-2 md:px-4 md:pb-4">
          <div ref={stageViewportRef} className="relative h-full w-full overflow-auto overscroll-contain flex items-start justify-center">
            <div
              className="relative rounded-[2rem] bg-black/5"
              style={{
                width: stageSize.width,
                height: stageSize.height,
                maxWidth: GAME_STAGE_MAX_WIDTH,
                maxHeight: GAME_STAGE_MAX_HEIGHT,
                minWidth: Math.min(stageSize.width, 360),
                minHeight: Math.min(stageSize.height, 240),
              }}
            >
              {renderGame()}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Pause Overlay Menu */}
      {isPaused && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center animate-fade-in-up">
           <div className="bg-white rounded-[2rem] p-8 w-full max-w-sm text-center shadow-2xl border-4 border-yellow-400">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">游戏暂停</h2>
              
              <div className="space-y-4">
                 <button 
                   onClick={togglePause}
                   className="w-full bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2"
                 >
                    <Play fill="currentColor" /> 继续游戏
                 </button>
                 
                 <button 
                   onClick={() => window.location.reload()} // Quick restart hack or use a proper reset prop
                   className="w-full bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2"
                 >
                    <RotateCcw /> 重新开始
                 </button>

                 <button 
                   onClick={onExit}
                   className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 text-xl font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2"
                 >
                    <Home /> 退出
                 </button>
              </div>
           </div>
        </div>
      )}
      {/* 飘字反馈效果 */}
      {lastFeedback && (
        <div 
          key={lastFeedback.id}
          className={`fixed pointer-events-none z-[9999] font-black text-4xl animate-score-pop`}
          style={{ 
            left: lastFeedback.x, 
            top: lastFeedback.y,
            color: lastFeedback.value > 0 ? '#4CAF50' : '#E53935'
          }}
        >
          {lastFeedback.value > 0 ? `+${lastFeedback.value}` : lastFeedback.value}
        </div>
      )}

      {/* Global Styles for Animations */}
      <style>{`
        @keyframes score-pop {
          0% { transform: translate(-50%, 0) scale(0.5); opacity: 0; }
          20% { transform: translate(-50%, -20px) scale(1.2); opacity: 1; }
          100% { transform: translate(-50%, -100px) scale(1); opacity: 0; }
        }
        .animate-score-pop {
          animation: score-pop 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default GameEngine;
