import React, { useState, useEffect, useRef } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface GoNoGoGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
  screenshotScenario?: 'GREEN' | 'RED' | 'YELLOW';
}

// 1:1 Style Match from Cover Art (SignalScene)
const SignalLight = ({ state }: { state: 'red' | 'green' | 'yellow' | 'off' }) => {
  // Config based on cover art hex codes
  const styles = {
    housing: "bg-[#212121] border-[#424242]",
    red: {
      base: "bg-[#B71C1C]",
      shadow: "shadow-[0_0_30px_#B71C1C] md:shadow-[0_0_50px_#B71C1C]"
    },
    yellow: {
      base: "bg-[#F57F17]",
      // Yellow isn't used in logic, but part of visual design
      shadow: "shadow-[0_0_30px_#F57F17]"
    },
    green: {
      base: "bg-[#00E676]",
      shadow: "shadow-[0_0_30px_#00E676] md:shadow-[0_0_50px_#00E676]"
    }
  };

  return (
    <div className={`
      relative z-10 flex flex-col items-center justify-evenly shadow-2xl transition-all
      h-full aspect-[1/2.6] rounded-[2rem] border-[6px] md:border-[8px]
      ${styles.housing}
    `}>
      {/* 1. Red Light */}
      <div className={`
         w-[65%] aspect-square rounded-full transition-all duration-100 ease-in-out
         ${styles.red.base}
         ${state === 'red' ? `opacity-100 ${styles.red.shadow} scale-105` : 'opacity-20 scale-100'}
      `}></div>

      {/* 2. Yellow Light */}
      <div className={`
         w-[65%] aspect-square rounded-full transition-all duration-100 ease-in-out
         ${styles.yellow.base}
         ${state === 'yellow' ? `opacity-100 ${styles.yellow.shadow} scale-105` : 'opacity-20 scale-100'}
      `}></div>

      {/* 3. Green Light */}
      <div className={`
         w-[65%] aspect-square rounded-full transition-all duration-100 ease-in-out
         ${styles.green.base}
         ${state === 'green' ? `opacity-100 ${styles.green.shadow} scale-105` : 'opacity-20 scale-100'}
      `}></div>
    </div>
  );
};

const GoNoGoGame: React.FC<GoNoGoGameProps> = ({
  onScoreUpdate,
  onCorrect,
  onWrong,
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY,
  screenshotScenario
}) => {
  const [lightState, setLightState] = useState<'red' | 'green' | 'yellow' | 'off'>('off');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong' | 'missed' | 'early'>('none');
  const [tutorialStep, setTutorialStep] = useState(0);
  const [waitingForClick, setWaitingForClick] = useState(false);
  const [isRippleActive, setIsRippleActive] = useState(false);
  const [showRedSkipHint, setShowRedSkipHint] = useState(false);

  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  const timeoutsRef = useRef<number[]>([]);
  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  };
  // Difficulty adjustments: Hard mode is faster
  const showTime = difficulty === GameDifficulty.HARD ? 800 : 1200;

  const startRound = () => {
    setLightState('off');
    setFeedback('none');
    setWaitingForClick(false);

    if (isTutorial) return;

    // 1. Initial Delay (Inter-Trial Interval)
    const iti = Math.random() * 1000 + 500; // 0.5s - 1.5s

    // ensure no leftover timers
    clearAllTimeouts();
    const id1 = window.setTimeout(() => {
      // 2. Yellow Warning Signal (500ms)
      setLightState('yellow');

      const id2 = window.setTimeout(() => {
        // 3. Foreperiod (Off state before stimulus)
        setLightState('off');
        const foreperiod = Math.random() * 600 + 200; // 200ms - 800ms

        const id3 = window.setTimeout(() => {
          // 4. Stimulus (Red or Green)
          // 30% chance of Red (No-Go), 70% Green (Go)
          const isGreen = Math.random() > 0.3;
          setLightState(isGreen ? 'green' : 'red');
          setWaitingForClick(true);

          // Auto-fail or success if time runs out
          const id4 = window.setTimeout(() => {
            if (isGreen) {
              // Should have clicked green but didn't
              setFeedback('missed');
              onScoreUpdate(-5);
              onWrong();

              // Longer delay for elderly to read feedback
              setLightState('off');
              setWaitingForClick(false);
              const id5 = window.setTimeout(startRound, 2500);
              timeoutsRef.current.push(id5);
            } else {
              // Should NOT click red, and didn't -> Correct!
              setFeedback('correct');
              onScoreUpdate(5);
              onCorrect();

              setLightState('off');
              setWaitingForClick(false);
              // Next round
              const id6 = window.setTimeout(startRound, 1000);
              timeoutsRef.current.push(id6);
            }
          }, showTime);
          timeoutsRef.current.push(id4);

        }, foreperiod);
        timeoutsRef.current.push(id3);
      }, 500); // Yellow duration
      timeoutsRef.current.push(id2);
    }, iti);
    timeoutsRef.current.push(id1);
  };

  useEffect(() => {
    if (screenshotScenario) {
      clearAllTimeouts();
      setShowHint(false);
      setFeedback('none');
      setWaitingForClick(false);
      setLightState(
        screenshotScenario === 'GREEN'
          ? 'green'
          : screenshotScenario === 'RED'
            ? 'red'
            : 'yellow'
      );
      return () => { clearAllTimeouts(); };
    }
    if (!isTutorial) {
      startRound();
    } else {
      setShowHint(true);
      if (tutorialStep === 0) {
        setHintText(<>当<span className="text-yellow-400 font-bold text-2xl drop-shadow-md mx-1">黄灯</span>亮起时：<br />表示<span className="font-bold">预备</span>，请集中注意力！<br />(此时不要点击)</>);
        setLightState('yellow');
      } else if (tutorialStep === 1) {
        setHintText(<>绿灯亮起时：<br /><span className="text-[#00E676] font-bold text-2xl drop-shadow-md">立即点击按钮</span></>);
        setLightState('green');
      } else if (tutorialStep === 2) {
        setHintText(<>红灯亮起时：<br /><span className="text-[#B71C1C] font-bold text-2xl drop-shadow-md">千万不要点！</span><br /><span className="text-gray-500 text-sm">(等待灯灭)</span></>);
        setLightState('red');
        setShowRedSkipHint(true); // 显示跳过按钮
      }
    }
    return () => { clearAllTimeouts(); };
  }, [isTutorial, tutorialStep, screenshotScenario]);

  const handleHintConfirm = () => {
    setShowHint(false);
    if (isTutorial) {
      if (tutorialStep === 0) {
        // Yellow demo done, move to Green demo
        setLightState('off');
        const id = window.setTimeout(() => {
          setTutorialStep(1);
        }, 500);
        timeoutsRef.current.push(id);
      } else if (tutorialStep === 1) {
        setLightState('green');
        setWaitingForClick(true);
      } else if (tutorialStep === 2) {
        // 用户理解了红灯不要点，直接完成教程
        setShowRedSkipHint(false);
        if (onTutorialPass) onTutorialPass();
      }
    }
  };

  const handleAction = () => {
    if (screenshotScenario) return;
    // Visual ripple effect
    setIsRippleActive(true);
    setTimeout(() => setIsRippleActive(false), 400);

    // Ignore input while showing hint modal
    if (showHint) return;

    // In normal mode, ignore input while feedback is showing to prevent timer overlap
    if (!isTutorial && feedback !== 'none') return;

    // 1. Handle Early Click (Yellow or Off state)
    if (!waitingForClick) {
      // In tutorial mode, we want to explain why it's early
      if (isTutorial) {
        setFeedback('early');
        setTimeout(() => setFeedback('none'), 2000);
        return;
      }

      clearAllTimeouts();
      setFeedback('early');
      onScoreUpdate(-5);
      onWrong();

      const idA = window.setTimeout(() => {
        setFeedback('none');
        setLightState('off');
        const idB = window.setTimeout(startRound, 1000);
        timeoutsRef.current.push(idB);
      }, 2000);
      timeoutsRef.current.push(idA);
      return;
    }

    // 2. Normal Click Logic (Green/Red)
    if (lightState === 'green') {
      clearAllTimeouts();
      setWaitingForClick(false);
      setFeedback('correct');
      onScoreUpdate(10);
      onCorrect();

      if (isTutorial && tutorialStep === 1) {
        const id = window.setTimeout(() => {
          setFeedback('none');
          setTutorialStep(2);
        }, 1000);
        timeoutsRef.current.push(id);
      } else if (!isTutorial) {
        setLightState('off');
        const id = window.setTimeout(startRound, 800);
        timeoutsRef.current.push(id);
      }

    } else if (lightState === 'red') {
      // Failed No-Go
      if (isTutorial && tutorialStep === 2) {
        // In tutorial Red step, if they click, they failed the "don't click" instruction
        clearAllTimeouts();
        setWaitingForClick(false);
        setFeedback('wrong');

        // Force retry the Red tutorial step after a delay
        const retryId = window.setTimeout(() => {
          setFeedback('none');
          setLightState('off');
          const restartStepId = window.setTimeout(() => {
            setShowHint(true); // Show the instruction again
          }, 500);
          timeoutsRef.current.push(restartStepId);
        }, 2500);
        timeoutsRef.current.push(retryId);
      } else if (!isTutorial) {
        clearAllTimeouts();
        setWaitingForClick(false);
        setFeedback('wrong');
        setShowRedSkipHint(false);
        onScoreUpdate(-10);
        onWrong();
        setLightState('off');
        const id = window.setTimeout(startRound, 2500);
        timeoutsRef.current.push(id);
      }
    }
  };

  // Button Styles matching Dark Theme
  const buttonBaseClass = "w-full py-4 md:py-6 rounded-[2rem] text-2xl md:text-4xl font-black text-white shadow-lg transition-all transform active:scale-95 active:shadow-none flex items-center justify-center gap-4 border-b-8 relative overflow-hidden";
  const buttonActive = "bg-[#424242] border-[#212121] hover:bg-[#616161] hover:border-[#424242] active:border-b-0 active:translate-y-2";

  return (
    <div className="flex flex-col items-center justify-center h-full w-full py-4 md:py-6 bg-gray-800 relative overflow-hidden rounded-xl">

      {/* Blue Gradient Pulse Effect from Cover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent animate-pulse pointer-events-none"></div>

      {isTutorial && showHint && (
        <TutorialModal 
          message={hintText} 
          onConfirm={handleHintConfirm}
          skipText={showRedSkipHint ? '已经记住了，跳过等待' : undefined}
          onSkip={showRedSkipHint ? handleHintConfirm : undefined}
        />
      )}

      {/* Main Content Wrapper */}
      <div className="flex flex-col items-center justify-between w-full max-w-lg h-full py-2 z-10">

        {/* Signal Light Container */}
        <div className="relative flex-1 w-full flex flex-col items-center justify-center min-h-0 py-4 gap-4">

          {/* Dynamic Instruction Text */}
          <div className="h-20 flex flex-col items-center justify-center text-center z-20 w-full px-3">
            {feedback === 'none' && (
              <div className="backdrop-blur-md bg-black/40 border-2 border-white/10 rounded-3xl px-5 py-2 shadow-xl transition-all duration-300 w-full max-w-[280px]">
                {lightState === 'yellow' && (
                  <div className="animate-bounce-short">
                    <div className="text-yellow-400 text-2xl md:text-3xl font-black tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">预备...</div>
                    <div className="text-yellow-100/90 text-lg font-medium mt-1">集中注意力</div>
                  </div>
                )}
                {lightState === 'green' && (
                  <div className="animate-pulse">
                    <div className="text-[#00E676] text-3xl md:text-4xl font-black tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">点击按钮！</div>
                    <div className="text-green-100/90 text-lg font-medium mt-1">快！</div>
                  </div>
                )}
                {lightState === 'red' && (
                  <div className="animate-pulse">
                    <div className="text-[#FF5252] text-3xl md:text-4xl font-black tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">不要点！</div>
                    <div className="text-red-100/90 text-lg font-medium mt-1">忍住</div>
                  </div>
                )}
                {lightState === 'off' && (
                  <div className="text-gray-400 text-xl font-bold tracking-wider">等待信号...</div>
                )}
              </div>
            )}
          </div>

          <div className="h-full max-h-[48vh] w-auto flex items-center justify-center relative">
            <SignalLight state={lightState} />
          </div>

          {/* Feedback Overlay - Moved outside the narrow SignalLight container to allow full width */}
          {feedback !== 'none' && (
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              {feedback === 'correct' && (
                <div className="flex flex-col items-center animate-bounce-short">
                  <span className="text-[#00E676] text-[8rem] md:text-[10rem] leading-none font-black drop-shadow-[0_0_25px_rgba(0,230,118,0.6)]">✓</span>
                  <span className="text-white text-2xl font-bold bg-[#00E676]/20 border border-[#00E676]/50 px-6 py-2 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(0,230,118,0.3)]">好样的！</span>
                </div>
              )}
              {feedback === 'wrong' && (
                <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md bg-black/90 text-white px-8 py-6 rounded-3xl border-2 border-[#FF5252]/30 flex flex-col items-center gap-3 shadow-2xl backdrop-blur-lg">
                  <div className="text-3xl md:text-4xl font-black text-[#FF5252] drop-shadow-sm">点错了！</div>
                  <div className="text-xl md:text-2xl text-red-100 text-center leading-relaxed font-medium">红灯亮起时，千万不要点击。请注意观察并重试。</div>
                </div>
              )}
              {feedback === 'missed' && (
                <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md bg-black/90 text-white px-8 py-6 rounded-3xl border-2 border-gray-500/30 flex flex-col items-center gap-3 shadow-2xl backdrop-blur-lg">
                  <div className="text-3xl md:text-4xl font-black text-gray-300 drop-shadow-sm">太慢了</div>
                  <div className="text-xl md:text-2xl text-gray-300 text-center leading-relaxed font-medium">绿灯亮起时，请尽快点击按钮以获得分数。</div>
                </div>
              )}
              {feedback === 'early' && (
                <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md bg-black/90 text-white px-8 py-6 rounded-3xl border-2 border-yellow-600/30 flex flex-col items-center gap-3 shadow-2xl backdrop-blur-lg">
                  <div className="text-3xl md:text-4xl font-black text-yellow-400 drop-shadow-sm">太急了</div>
                  <div className="text-xl md:text-2xl text-yellow-100 text-center leading-relaxed font-medium">还没亮灯就点击了，请等待信号再操作。</div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Control Button */}
        <div className="w-full px-5 md:px-8 pb-3 md:pb-6 shrink-0">
          <button
            onClick={handleAction}
            className={`
                  ${buttonBaseClass}
                  ${buttonActive}
                `}
          >
            {/* Ripple Effect Element */}
            {isRippleActive && (
              <span className="absolute inset-0 bg-white/20 animate-ping rounded-full pointer-events-none"></span>
            )}
            <span className="drop-shadow-md tracking-[0.2em] relative z-10">点击</span>

            {/* Tutorial Hand Hint */}
            {isTutorial && waitingForClick && lightState === 'green' && (
              <div className="absolute -top-12 right-0 animate-bounce text-yellow-400 z-20">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 11c.6 0 1 .4 1 1v3.5c0 2.5-2 4.5-4.5 4.5h-3.3c-.5 0-1-.2-1.4-.6l-4.1-4.1c-.4-.4-.4-1 0-1.4.4-.4 1-.4 1.4 0l1.9 1.9V7c0-.6.4-1 1-1s1 .4 1 1v5h.5V5c0-.6.4-1 1-1s1 .4 1 1v6h.5V6c0-.6.4-1 1-1s1 .4 1 1v5h.5V8c0-.6.4-1 1-1s1 .4 1 1v3z" />
                </svg>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoNoGoGame;
