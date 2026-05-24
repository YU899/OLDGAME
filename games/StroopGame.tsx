import React, { useState, useEffect, useCallback, useRef } from 'react';
import { STROOP_COLORS, STROOP_WORDS } from '../constants';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface StroopGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
  screenshotScenario?: 'HARD_INCONGRUENT';
}

const StroopGame: React.FC<StroopGameProps> = ({
  onScoreUpdate,
  onCorrect,
  onWrong,
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY,
  screenshotScenario
}) => {
  const [currentWord, setCurrentWord] = useState('');
  const [currentColor, setCurrentColor] = useState(STROOP_COLORS[0]);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [tutorialProgress, setTutorialProgress] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const [compactMode, setCompactMode] = useState(false);
  const [ultraCompactMode, setUltraCompactMode] = useState(false);

  // Tutorial State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  // ISTJ Requirement: Proper resource cleanup
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const generateNewRound = useCallback(() => {
    setIsNavigating(false);
    setFeedback('none');
    
    // Difficulty logic: use more colors in hard mode
    const activeColors = difficulty === GameDifficulty.HARD ? STROOP_COLORS : STROOP_COLORS.slice(0, 4);
    const activeWords = difficulty === GameDifficulty.HARD ? STROOP_WORDS : STROOP_WORDS.slice(0, 4);
    
    const randomWordIdx = Math.floor(Math.random() * activeWords.length);
    const randomColorIdx = Math.floor(Math.random() * activeColors.length);
    setCurrentWord(activeWords[randomWordIdx]);
    setCurrentColor(activeColors[randomColorIdx]);
  }, [difficulty]);

  // Initialize Tutorial Steps
  useEffect(() => {
    if (isTutorial) {
      setShowHint(true);
      const activeColors = STROOP_COLORS; // Use full set for tutorial clarity if needed, or stick to basic
      if (tutorialProgress === 0) {
        setHintText(<>文字写着“绿色”，但颜色是<span className="text-red-400 font-bold mx-1">红色</span>。<br />请点击下方的<span className="font-bold text-red-400 mx-1">红色按钮</span>！</>);
        setCurrentWord('绿色');
        setCurrentColor(activeColors[0]); // Red
      } else if (tutorialProgress === 1) {
        setHintText(<>做得好！这次文字颜色是<span className="text-blue-400 font-bold mx-1">蓝色</span>。<br />请点击<span className="font-bold text-blue-400 mx-1">蓝色按钮</span>。</>);
        setCurrentWord('红色');
        setCurrentColor(activeColors[2]); // Blue
      } else {
        setHintText(<>最后一次！请忽略文字内容，只看<span className="text-green-400 font-bold mx-1">颜色</span>。</>);
        setCurrentWord('黄色');
        setCurrentColor(activeColors[3]); // Green
      }
      setFeedback('none');
      setIsNavigating(false);
    }
  }, [isTutorial, tutorialProgress]);

  const handleHintConfirm = () => {
    setShowHint(false);
  };

  // Initial game start (Normal mode only)
  useEffect(() => {
    if (!isTutorial) {
      generateNewRound();
    }
  }, [isTutorial, generateNewRound]);

  useEffect(() => {
    if (!screenshotScenario) return;
    if (screenshotScenario === 'HARD_INCONGRUENT') {
      setShowHint(false);
      setIsNavigating(false);
      setFeedback('none');
      setCurrentWord('白菜');
      setCurrentColor(STROOP_COLORS[0]);
    }
  }, [screenshotScenario]);

  useEffect(() => {
    const updateCompactMode = () => {
      const height = window.innerHeight;
      setUltraCompactMode(height <= 690);
      setCompactMode(height <= 790);
    };
    updateCompactMode();
    window.addEventListener('resize', updateCompactMode);
    return () => window.removeEventListener('resize', updateCompactMode);
  }, []);

  const handleChoice = (colorValue: string) => {
    if (isNavigating || showHint) return;

    const isCorrect = colorValue === currentColor.value;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (isTutorial) {
      if (isCorrect) {
        setFeedback('correct');
        setIsNavigating(true);
        timeoutRef.current = setTimeout(() => {
          const nextProgress = tutorialProgress + 1;
          if (nextProgress >= 3) {
            if (onTutorialPass) onTutorialPass();
          } else {
            setTutorialProgress(nextProgress);
          }
        }, 800);
      } else {
        setFeedback('wrong');
        setIsNavigating(true);
        timeoutRef.current = setTimeout(() => {
          setFeedback('none');
          setIsNavigating(false);
        }, 800);
      }
      return;
    }

    // Normal Game Logic
    setIsNavigating(true);
    if (isCorrect) {
      setFeedback('correct');
      onScoreUpdate(10);
      onCorrect();
      timeoutRef.current = setTimeout(generateNewRound, 500);
    } else {
      setFeedback('wrong');
      onScoreUpdate(-5);
      onWrong();
      timeoutRef.current = setTimeout(() => {
        setFeedback('none');
        setIsNavigating(false);
      }, 500);
    }
  };

  return (
    <div className={`flex flex-col items-center h-full w-full relative ${ultraCompactMode ? 'py-3 md:py-4' : compactMode ? 'py-4 md:py-5' : 'py-6 md:py-8'}`}>

      {/* Modal Overlay for Tutorial */}
      {isTutorial && showHint && (
        <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {!isTutorial && (
        <div className={`flex-none text-white drop-shadow-md font-bold bg-black/20 rounded-full backdrop-blur-sm text-center mx-2 z-10 ${ultraCompactMode ? 'text-base md:text-lg mb-1.5 px-4 py-1.5' : compactMode ? 'text-lg md:text-xl mb-2 px-5 py-2' : 'text-lg md:text-2xl mb-2 px-6 py-2'}`}>
          请点击文字显示的<span className="text-yellow-300 mx-1">颜色</span>
        </div>
      )}

      {/* Stimulus Area */}
      <div className={`flex-1 flex items-center justify-center w-full relative min-h-0 z-0 ${ultraCompactMode ? 'my-1.5' : compactMode ? 'my-2' : 'my-2'}`}>
        <div
          className={`relative z-10 bg-white rounded-3xl border transition-transform duration-300 flex items-center justify-center ${ultraCompactMode ? 'px-8 py-5 md:px-10 md:py-6' : compactMode ? 'px-10 py-6 md:px-12 md:py-7' : 'px-12 py-8 md:px-16 md:py-10'}`}
          style={{
            minWidth: 220,
            maxWidth: '90%',
            borderColor: 'rgba(255,255,255,0.8)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.22)'
          }}
        >
          {feedback !== 'none' && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/95 rounded-2xl z-20 animate-fade-in-up">
              <span className={`text-5xl md:text-6xl font-black ${feedback === 'correct' ? 'text-green-600' : 'text-red-500'}`}>
                {feedback === 'correct' ? '✓' : 'X'}
              </span>
            </div>
          )}

          <h1
            className={`font-black transition-all duration-300 select-none whitespace-nowrap ${ultraCompactMode ? 'text-5xl sm:text-6xl md:text-7xl' : compactMode ? 'text-6xl sm:text-7xl md:text-8xl' : 'text-6xl sm:text-7xl md:text-9xl'}`}
            style={{
              color: currentColor.value,
              letterSpacing: '0.2em',
              textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
            }}
          >
            {currentWord}
          </h1>
        </div>
      </div>

      {/* Controls */}
      <div className={`flex-none w-full max-w-3xl z-10 ${ultraCompactMode ? 'px-3 pb-3 md:pb-4' : compactMode ? 'px-3 pb-4 md:pb-5' : 'px-4 pb-4 md:pb-8'}`}>
        <div className={`grid ${difficulty === GameDifficulty.HARD ? 'grid-cols-3' : 'grid-cols-2'} ${ultraCompactMode ? 'gap-2.5 md:gap-3 h-28 md:h-32' : compactMode ? 'gap-3 md:gap-4 h-30 md:h-40' : 'gap-3 md:gap-6 h-32 md:h-48'}`}>
          {(difficulty === GameDifficulty.HARD ? STROOP_COLORS : STROOP_COLORS.slice(0, 4)).map((color) => (
            <button
              key={color.value}
              onClick={() => handleChoice(color.value)}
              disabled={(isNavigating && feedback !== 'none') || showHint}
              className={`
                group relative overflow-hidden rounded-2xl shadow-[0_4px_0_rgba(0,0,0,0.2)] md:shadow-[0_6px_0_rgba(0,0,0,0.2)] transition-all duration-150 active:scale-95 active:translate-y-1 active:shadow-none
                ${isNavigating || showHint ? 'cursor-not-allowed opacity-90' : 'cursor-pointer hover:brightness-110'}
                border-2 border-white/20 flex items-center justify-center
              `}
              style={{
                backgroundColor: color.value,
              }}
            >
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none"></div>
              <span className={`relative z-10 font-black text-white drop-shadow-md ${ultraCompactMode ? 'text-xl md:text-2xl' : compactMode ? 'text-2xl md:text-3xl' : 'text-2xl md:text-4xl'}`}>
                {color.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StroopGame;
