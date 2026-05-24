import React, { useState, useEffect } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface CorsiBlockGameProps {
   onScoreUpdate: (points: number) => void;
   onCorrect: () => void;
   onWrong: () => void;
   isTutorial?: boolean;
   onTutorialPass?: () => void;
   difficulty?: GameDifficulty;
}

const CorsiBlockGame: React.FC<CorsiBlockGameProps> = ({
   onScoreUpdate,
   onCorrect,
   onWrong,
   isTutorial = false,
   onTutorialPass,
   difficulty = GameDifficulty.EASY
}) => {
   const [sequence, setSequence] = useState<number[]>([]);
   const [userSequence, setUserSequence] = useState<number[]>([]);
   const [isPlaying, setIsPlaying] = useState(false);
   const [activeWindow, setActiveWindow] = useState<number | null>(null);
   const [level, setLevel] = useState(1);

   // Tutorial Modal State
   const [showHint, setShowHint] = useState(false);
   const [hintText, setHintText] = useState<React.ReactNode>('');

   const windows = [0, 1, 2, 3, 4, 5, 6, 7, 8];

   const startLevel = () => {
      const isHard = difficulty === GameDifficulty.HARD;
      const initialLen = isHard ? 4 : 2;
      const len = isTutorial ? 3 : (level + initialLen);
      const newSeq = [];
      for (let i = 0; i < len; i++) {
         newSeq.push(Math.floor(Math.random() * 9));
      }
      setSequence(newSeq);
      setUserSequence([]);
      // Don't play yet if tutorial
      if (!isTutorial) {
         playSequence(newSeq);
      }
   };

   const playSequence = async (seq: number[]) => {
      setIsPlaying(true);
      const flashDuration = difficulty === GameDifficulty.HARD ? 500 : 800;
      const intervalDuration = difficulty === GameDifficulty.HARD ? 300 : 500;

      for (let i = 0; i < seq.length; i++) {
         await new Promise(r => setTimeout(r, intervalDuration));
         setActiveWindow(seq[i]);
         await new Promise(r => setTimeout(r, flashDuration));
         setActiveWindow(null);
      }
      setIsPlaying(false);
   };

   useEffect(() => {
      if (isTutorial) {
         setShowHint(true);
         setHintText("请仔细看窗户亮灯的顺序。");
      }
      startLevel();
   }, [level, isTutorial]);

   const handleHintConfirm = () => {
      setShowHint(false);
      // Play sequence now
      playSequence(sequence);
   };

   const handleTap = (idx: number) => {
      if (isPlaying || showHint) return;

      setActiveWindow(idx);
      setTimeout(() => setActiveWindow(null), 200);

      const nextIndex = userSequence.length;
      if (sequence[nextIndex] === idx) {
         const newUserSeq = [...userSequence, idx];
         setUserSequence(newUserSeq);

         if (newUserSeq.length === sequence.length) {
            onScoreUpdate(10 * level);
            onCorrect();
            if (isTutorial) {
               if (onTutorialPass) onTutorialPass();
            } else {
               setTimeout(() => setLevel(prev => prev + 1), 1000);
            }
         }
      } else {
         onScoreUpdate(-5);
         onWrong();
         setTimeout(() => playSequence(sequence), 1000);
         setUserSequence([]);
      }
   };

   return (
      <div className="flex flex-col items-center justify-center h-full w-full py-2 md:py-4 relative">

         {isTutorial && showHint && (
            <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
         )}

         {/* Status Bar */}
         {!isTutorial && (
            <div className="flex-none bg-black/30 text-white px-4 py-1 rounded-full mb-2 font-bold backdrop-blur-sm z-10">
               {isPlaying ? "请观察..." : "请复述顺序"} (第 {level} 关)
            </div>
         )}

         {/* Building Container - Compact */}
         <div className="flex-1 flex items-center justify-center w-full min-h-0 p-2 z-0">
            <div className="bg-[#283593] p-4 md:p-6 rounded-t-[2rem] shadow-2xl border-4 border-[#1A237E] relative w-full max-w-md h-full max-h-[70vh] aspect-[3/4] flex items-center justify-center">
               {/* Roof hint */}
               <div className="absolute -top-6 md:-top-10 left-1/2 -translate-x-1/2 w-3/4 h-6 md:h-10 bg-[#1A237E] rounded-t-full"></div>

               <div className="grid grid-cols-3 gap-2 md:gap-4 w-full h-full">
                  {windows.map((i) => (
                     <button
                        key={i}
                        onClick={() => handleTap(i)}
                        disabled={isPlaying || showHint}
                        className={`
                        w-full h-full rounded-t-full border-b-4 border-gray-400 shadow-inner transition-all duration-200 relative
                        ${activeWindow === i ? 'bg-[#FFEB3B] shadow-[0_0_30px_#FFEB3B] scale-105' : 'bg-[#1A237E] active:bg-[#304FFE]'}
                     `}
                     >
                        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-2 opacity-30 pointer-events-none">
                           <div className="bg-black/20"></div><div className="bg-black/20"></div>
                           <div className="bg-black/20"></div><div className="bg-black/20"></div>
                        </div>
                     </button>
                  ))}
               </div>
            </div>
         </div>
      </div>
   );
};

export default CorsiBlockGame;