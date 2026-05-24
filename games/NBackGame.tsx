import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface NBackGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
  screenshotScenario?: 'HARD_EXAMPLE';
}

// --- Custom SVG Mahjong Tiles (Unchanged) ---
const TileTwoBamboo = () => (
  <svg viewBox="0 0 100 120" className="w-[60%] h-[80%]">
    <path d="M50 20 L50 50" stroke="#2E7D32" strokeWidth="12" strokeLinecap="round" />
    <path d="M50 70 L50 100" stroke="#2E7D32" strokeWidth="12" strokeLinecap="round" />
  </svg>
);

const TileSixBamboo = () => (
  <svg viewBox="0 0 100 120" className="w-[70%] h-[80%]">
    <path d="M30 20 L30 40" stroke="#2E7D32" strokeWidth="10" strokeLinecap="round" />
    <path d="M70 20 L70 40" stroke="#2E7D32" strokeWidth="10" strokeLinecap="round" />
    <path d="M30 50 L30 70" stroke="#2E7D32" strokeWidth="10" strokeLinecap="round" />
    <path d="M70 50 L70 70" stroke="#2E7D32" strokeWidth="10" strokeLinecap="round" />
    <path d="M30 80 L30 100" stroke="#2E7D32" strokeWidth="10" strokeLinecap="round" />
    <path d="M70 80 L70 100" stroke="#2E7D32" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

const TileWhiteBoard = () => (
  <svg viewBox="0 0 100 130" className="w-[85%] h-[85%]">
    <rect x="5" y="5" width="90" height="120" rx="8" fill="none" stroke="#1E88E5" strokeWidth="6" />
    <rect x="12" y="12" width="76" height="106" rx="4" fill="none" stroke="#90CAF9" strokeWidth="2" />
    <path d="M15 25 Q25 25 25 15" fill="none" stroke="#1E88E5" strokeWidth="4" strokeLinecap="round" />
    <path d="M85 25 Q75 25 75 15" fill="none" stroke="#1E88E5" strokeWidth="4" strokeLinecap="round" />
    <path d="M15 105 Q25 105 25 115" fill="none" stroke="#1E88E5" strokeWidth="4" strokeLinecap="round" />
    <path d="M85 105 Q75 105 75 115" fill="none" stroke="#1E88E5" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Mahjong3DTile: React.FC<{ type: string }> = ({ type }) => {
  const renderContent = () => {
    switch (type) {
      case '红中': return <span className="text-[#D32F2F] font-serif font-black tracking-tighter scale-y-110 text-[5rem] md:text-[7rem]" style={{ fontFamily: '"Kaiti SC", "STKaiti", "KaiTi", serif' }}>中</span>;
      case '發': return <span className="text-[#2E7D32] font-serif font-black scale-y-110 text-[5rem] md:text-[7rem]" style={{ fontFamily: '"Kaiti SC", "STKaiti", "KaiTi", serif' }}>發</span>;
      case '八万': return <div className="flex flex-col items-center justify-center gap-1 md:gap-4 mt-2"><span className="text-black font-black text-[2rem] md:text-[3rem] leading-none font-serif">八</span><span className="text-[#D32F2F] font-black text-[3rem] md:text-[5rem] leading-none font-serif">萬</span></div>;
      case '二条': return <div className="w-full h-full flex items-center justify-center"><TileTwoBamboo /></div>;
      case '六索': return <div className="w-full h-full flex items-center justify-center pt-2"><TileSixBamboo /></div>;
      case '白板': return <TileWhiteBoard />;
      default: return <span className="text-4xl">{type}</span>;
    }
  };

  return (
    <div className={`relative w-40 h-56 md:w-64 md:h-80 select-none transition-transform duration-300 hover:scale-105`}>
      <div className={`absolute inset-0 bg-[#00796B] rounded-3xl translate-y-3 translate-x-2 md:translate-y-5 md:translate-x-3 shadow-2xl`}></div>
      <div className={`absolute inset-0 bg-[#E0F7FA] rounded-3xl transform translate-y-1 translate-x-0.5 md:translate-y-2 md:translate-x-1`}></div>
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F5] rounded-3xl border border-white shadow-[inset_0_-8px_10px_rgba(0,0,0,0.05)] flex items-center justify-center overflow-hidden">
        <div className="absolute top-2 left-4 right-4 h-12 md:h-16 bg-gradient-to-b from-white to-transparent opacity-80 rounded-t-2xl z-10 pointer-events-none"></div>
        <div className={`flex items-center justify-center w-full h-full z-0`}>{renderContent()}</div>
      </div>
    </div>
  );
};

const TILES_SET = ['红中', '發', '八万', '白板', '二条', '六索'];

const NBackGame: React.FC<NBackGameProps> = ({
  onScoreUpdate,
  onCorrect,
  onWrong,
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY,
  screenshotScenario
}) => {
  const [history, setHistory] = useState<string[]>([]);
  const [currentTile, setCurrentTile] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [isWaiting, setIsWaiting] = useState(false);
  const [compactMode, setCompactMode] = useState(false);
  const [ultraCompactMode, setUltraCompactMode] = useState(false);

  const [tutorialStep, setTutorialStep] = useState(0);
  const [showTutorialAction, setShowTutorialAction] = useState(false);

  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  // Setup Tutorial Step
  useEffect(() => {
    if (isTutorial) {
      setIsWaiting(false);
      setShowHint(true);

      if (tutorialStep === 0) {
        setCurrentTile('红中');
        setHintText(<>请记住第一张牌：<br /><span className="text-[#EF5350] text-5xl font-serif font-bold mx-2 drop-shadow-md">红中</span></>);
      } else if (tutorialStep === 1) {
        setCurrentTile('红中');
        setHintText(<>现在显示的是"红中"。<br />和上一张一样吗？<br />请点击<span className="text-green-400 font-bold mx-1">相同</span></>);
      } else if (tutorialStep === 2) {
        setCurrentTile('發');
        setHintText(<>现在是"發财"。<br />和刚才的"红中"一样吗？<br />请点击<span className="text-red-400 font-bold mx-1">不同</span></>);
      } else if (tutorialStep === 3) {
        setCurrentTile('發');
        setHintText(<>又出现"發财"了。<br />和上一张一样吗？<br />请点击<span className="text-green-400 font-bold mx-1">相同</span></>);
      }
    }
  }, [isTutorial, tutorialStep]);

  const handleHintConfirm = () => {
    setShowHint(false);

    // Execute Tutorial Step Logic only after confirm
    if (isTutorial) {
      if (tutorialStep === 0) {
        // Step 0 -> Step 1
        setHistory(['红中']);
        setTutorialStep(1);
      } else if (tutorialStep === 1) {
        setShowTutorialAction(true);
      } else if (tutorialStep === 2) {
        setShowTutorialAction(true);
      } else if (tutorialStep === 3) {
        setShowTutorialAction(true);
      }
    }
  };

  const nextTile = () => {
    setIsWaiting(false);
    setFeedback('none');

    if (isTutorial) return;

    const activeTiles = TILES_SET;
    const shouldMatch = Math.random() > 0.4; // 40% match chance
    const nValue = difficulty === GameDifficulty.HARD ? 2 : 1;
    const targetTile = history.length >= nValue ? history[history.length - nValue] : null;
    let newTile = '';

    if (shouldMatch && targetTile) {
      newTile = targetTile;
    } else {
      const otherTiles = targetTile
        ? activeTiles.filter(t => t !== targetTile)
        : activeTiles;
      newTile = otherTiles[Math.floor(Math.random() * otherTiles.length)];
    }

    setCurrentTile(newTile);
  };

  const handleDecision = (isSame: boolean) => {
    if (isWaiting || !currentTile || showHint) return;

    if (isTutorial) {
      // Tutorial is always 1-back for simplicity
      let isStepCorrect = false;
      if (tutorialStep === 1 && isSame) isStepCorrect = true;
      if (tutorialStep === 2 && !isSame) isStepCorrect = true;
      if (tutorialStep === 3 && isSame) isStepCorrect = true;

      if (isStepCorrect) {
        setFeedback('correct');
        setShowTutorialAction(false);
        setTimeout(() => {
          setFeedback('none');
          setHistory(prev => [...prev, currentTile!]);
          const nextStep = tutorialStep + 1;
          if (tutorialStep === 3) {
            if (onTutorialPass) onTutorialPass();
          } else {
            setTutorialStep(nextStep);
            setIsWaiting(true);
          }
        }, 800);
      } else {
        setFeedback('wrong');
        setTimeout(() => setFeedback('none'), 800);
      }
      return;
    }

    // Normal Game
    const nValue = difficulty === GameDifficulty.HARD ? 2 : 1;
    if (history.length < nValue) {
      // Not enough history to compare yet
      setFeedback('correct');
      setHistory(prev => [...prev, currentTile!]);
      setTimeout(nextTile, 1000);
      return;
    }

    const targetTile = history[history.length - nValue];
    const actuallySame = currentTile === targetTile;

    if (isSame === actuallySame) {
      setFeedback('correct');
      onScoreUpdate(10);
      onCorrect();
    } else {
      setFeedback('wrong');
      onScoreUpdate(-5);
      onWrong();
    }

    setHistory(prev => [...prev, currentTile]);
    setIsWaiting(true);
    setTimeout(nextTile, 1200);
  };

  useEffect(() => {
    if (!isTutorial && !currentTile) {
      nextTile();
    }
  }, [isTutorial, currentTile]);

  useEffect(() => {
    if (!screenshotScenario) return;
    if (screenshotScenario === 'HARD_EXAMPLE') {
      setFeedback('none');
      setIsWaiting(false);
      setShowHint(false);
      setShowTutorialAction(false);
      setTutorialStep(0);
      setHistory(['红中', '發', '红中']);
      setCurrentTile('红中');
    }
  }, [screenshotScenario]);

  useEffect(() => {
    const updateCompactMode = () => {
      const height = window.innerHeight;
      setUltraCompactMode(height <= 760);
      setCompactMode(height <= 860);
    };
    updateCompactMode();
    window.addEventListener('resize', updateCompactMode);
    return () => window.removeEventListener('resize', updateCompactMode);
  }, []);

  return (
    <div className={`flex flex-col items-center h-full w-full relative ${ultraCompactMode ? 'py-2 md:py-3' : compactMode ? 'py-3 md:py-4' : 'py-6 md:py-8'}`}>

      {/* Tutorial Overlay */}
      {isTutorial && showHint && (
        <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {/* 
        INSTRUCTION / FEEDBACK BAR 
        Visible in both Normal and Tutorial modes to show feedback (Correct/Wrong).
      */}
      <div className={`
        flex-none font-bold drop-shadow-md rounded-full backdrop-blur-sm shadow-inner border text-center z-10 transition-all duration-300 ${ultraCompactMode ? 'text-sm md:text-base px-3 py-1.5 mx-2' : compactMode ? 'text-base md:text-xl px-4 py-2 mx-2' : 'text-lg md:text-2xl px-6 py-3 md:px-10 md:py-4'}
        ${feedback === 'correct'
          ? 'bg-green-500/90 border-green-400 text-white scale-110 shadow-[0_0_20px_rgba(74,222,128,0.6)]'
          : feedback === 'wrong'
            ? 'bg-red-500/90 border-red-400 text-white scale-110 shadow-[0_0_20px_rgba(248,113,113,0.6)]'
            : 'bg-black/20 border-white/20 text-white'}
      `}>
        {feedback === 'correct' && <span>✓ 答对了!</span>}
        {feedback === 'wrong' && <span>✕ 答错了!</span>}
        {feedback === 'none' && (
          <>这张牌和<span className="text-yellow-300 mx-1 underline decoration-4 underline-offset-4">{(!isTutorial && difficulty === GameDifficulty.HARD) ? '前第2张' : '上一张'}</span>一样吗？</>
        )}
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full relative min-h-0 z-0">
        {/* ALWAYS SHOW TILE unless loading. */}
        <div className={`
          transform transition-all duration-500 ${ultraCompactMode ? 'scale-[0.64] md:scale-75' : compactMode ? 'scale-75 md:scale-[0.88]' : 'scale-90 md:scale-100'}
          ${isWaiting ? 'translate-y-20 opacity-0' : 'translate-y-0 opacity-100'}
        `}>
          {currentTile && <Mahjong3DTile type={currentTile} />}
        </div>
      </div>

      {/* Controls */}
      <div className={`flex-none flex w-full max-w-3xl z-10 ${ultraCompactMode ? 'gap-2 md:gap-3 px-3 pb-2 md:pb-3' : compactMode ? 'gap-3 md:gap-6 px-3 pb-3 md:pb-4' : 'gap-4 md:gap-12 px-4 pb-4 md:pb-6'}`}>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => handleDecision(true)}
          disabled={isWaiting || (isTutorial && (!showTutorialAction || showHint))}
          className={`shadow-[0_4px_0_#1b5e20] md:shadow-[0_8px_0_#1b5e20] border-none rounded-3xl relative transition-transform active:shadow-none active:translate-y-[4px] ${ultraCompactMode ? 'text-base md:text-lg py-2.5 md:py-3.5' : compactMode ? 'text-lg md:text-xl py-3 md:py-4' : 'text-xl md:text-2xl py-4 md:py-6'}`}
        >
          相同
        </Button>
        <Button
          variant="danger"
          fullWidth
          onClick={() => handleDecision(false)}
          disabled={isWaiting || (isTutorial && (!showTutorialAction || showHint))}
          className={`shadow-[0_4px_0_#b71c1c] md:shadow-[0_8px_0_#b71c1c] border-none rounded-3xl relative transition-transform active:shadow-none active:translate-y-[4px] ${ultraCompactMode ? 'text-base md:text-lg py-2.5 md:py-3.5' : compactMode ? 'text-lg md:text-xl py-3 md:py-4' : 'text-xl md:text-2xl py-4 md:py-6'}`}
        >
          不同
        </Button>
      </div>
    </div>
  );
};

export default NBackGame;
