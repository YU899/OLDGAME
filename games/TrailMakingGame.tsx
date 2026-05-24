import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface TrailMakingGameProps {
   onScoreUpdate: (points: number) => void;
   onCorrect: () => void;
   onWrong: () => void;
   isTutorial?: boolean;
   onTutorialPass?: () => void;
   difficulty?: GameDifficulty;
   screenshotScenario?: 'HARD_SAMPLE';
}

interface Node {
   id: number;
   x: number;
   y: number;
   label: string;
   order: number;
}

const TrailMakingGame: React.FC<TrailMakingGameProps> = ({
   onScoreUpdate,
   onCorrect,
   onWrong,
   isTutorial = false,
   onTutorialPass,
   difficulty = GameDifficulty.EASY,
   screenshotScenario
}) => {
   const [nodes, setNodes] = useState<Node[]>([]);
   const [nextExpectedOrder, setNextExpectedOrder] = useState(1);
   const [lines, setLines] = useState<{ x1: number, y1: number, x2: number, y2: number }[]>([]);

   // Tutorial Modal State
   const [showHint, setShowHint] = useState(false);
   const [hintText, setHintText] = useState<React.ReactNode>('');

   const generateLevel = useCallback(() => {
      const isHard = difficulty === GameDifficulty.HARD;
      const count = isTutorial ? 5 : (isHard ? 12 : 8);
      const newNodes: Node[] = [];
      const margin = 12;

      // 生成 TMT-B 序列标签 (1, A, 2, B, 3, C...)
      const getLabel = (order: number) => {
         if (!isHard) return order.toString();
         const num = Math.ceil(order / 2);
         const isLetter = order % 2 === 0;
         return isLetter ? String.fromCharCode(64 + num) : num.toString();
      };

      for (let i = 1; i <= count; i++) {
         let x, y, tooClose;
         let attempts = 0;
         do {
            x = Math.random() * (100 - 2 * margin) + margin;
            y = Math.random() * (100 - 2 * margin) + margin;
            tooClose = newNodes.some(n => Math.hypot(n.x - x, n.y - y) < 15);
            attempts++;
         } while (tooClose && attempts < 100);

         newNodes.push({ 
            id: i, 
            x, 
            y, 
            label: getLabel(i),
            order: i 
         });
      }
      setNodes(newNodes);
      setNextExpectedOrder(1);
      setLines([]);
   }, [difficulty, isTutorial]);

   useEffect(() => {
      generateLevel();
      if (isTutorial) {
         setShowHint(true);
         setHintText(
            <>
               请按照顺序连线：<br />
               <span className="font-bold text-blue-600 text-2xl">1 → 2 → 3 ...</span>
               {difficulty === GameDifficulty.HARD && (
                  <><br /><span className="text-sm text-gray-500">(困难模式需数字与字母交替：1 → A → 2 → B)</span></>
               )}
            </>
         );
      }
   }, [generateLevel, isTutorial]);

   useEffect(() => {
      if (!screenshotScenario) return;
      if (screenshotScenario !== 'HARD_SAMPLE') return;
      if (isTutorial) return;
      if (difficulty !== GameDifficulty.HARD) return;
      if (showHint) return;
      if (nodes.length < 2) return;
      const n1 = nodes.find(n => n.order === 1);
      const n2 = nodes.find(n => n.order === 2);
      if (!n1 || !n2) return;
      setLines([{ x1: n1.x, y1: n1.y, x2: n2.x, y2: n2.y }]);
      setNextExpectedOrder(3);
   }, [screenshotScenario, isTutorial, difficulty, showHint, nodes]);

   const handleNodeClick = (node: Node) => {
      if (showHint || nextExpectedOrder > nodes.length) return;

      if (node.order === nextExpectedOrder) {
         onScoreUpdate(10);
         onCorrect();

         if (node.order > 1) {
            const prevNode = nodes.find(n => n.order === node.order - 1);
            if (prevNode) {
               setLines(prev => [...prev, { x1: prevNode.x, y1: prevNode.y, x2: node.x, y2: node.y }]);
            }
         }

         const next = nextExpectedOrder + 1;
         setNextExpectedOrder(next);

         if (next > nodes.length) {
            setTimeout(() => {
               if (isTutorial && onTutorialPass) onTutorialPass();
               else generateLevel();
            }, 1000);
         }

      } else if (node.order > nextExpectedOrder) {
         onScoreUpdate(-5);
         onWrong();
      }
   };

   return (
      <div className="w-full h-full p-3 md:p-6 relative flex flex-col items-center justify-center bg-[#FDF6E3]">
         
         {isTutorial && showHint && (
            <TutorialModal message={hintText} onConfirm={() => setShowHint(false)} />
         )}

         {/* 笔记本容器 */}
         <div className="relative w-full max-w-[960px] aspect-[4/3] bg-[#FFFDE7] rounded-sm shadow-2xl border-l-[36px] border-l-[#FFEBEE] overflow-hidden flex items-center justify-center group">
            
            {/* 笔记本线圈视觉 */}
            <div className="absolute left-[-28px] top-0 bottom-0 w-[24px] flex flex-col justify-around py-3 z-20">
               {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-r from-gray-400 to-gray-200 shadow-inner border border-gray-500/30"></div>
               ))}
            </div>

            {/* 笔记本横线 */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#EF9A9A 1.5px, transparent 1px)', backgroundSize: '100% 40px' }}>
            </div>
            
            {/* 红色页边距线 */}
            <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-red-300 opacity-40"></div>

            {/* 连线层 - 使用手写墨水感线条 */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 filter blur-[0.5px]">
               {lines.map((l, i) => (
                  <line
                     key={i}
                     x1={`${l.x1}%`} y1={`${l.y1}%`}
                     x2={`${l.x2}%`} y2={`${l.y2}%`}
                     stroke="#2C3E50" 
                     strokeWidth="4" 
                     strokeLinecap="round"
                     strokeDasharray="1000"
                     className="animate-draw"
                  />
               ))}
            </svg>

            {/* 节点层 - 模拟手写字迹 */}
            {nodes.map((node) => {
               const isDone = node.order < nextExpectedOrder;
               const isNext = node.order === nextExpectedOrder;
               return (
                  <button
                     key={node.id}
                     onClick={() => handleNodeClick(node)}
                     className={`
                        absolute transform -translate-x-1/2 -translate-y-1/2 
                        w-12 h-12 md:w-20 md:h-20 rounded-full
                        font-serif font-bold text-3xl md:text-5xl 
                        flex items-center justify-center transition-all duration-300
                        ${isDone 
                           ? 'text-gray-300 line-through decoration-red-500/50 decoration-4' 
                           : 'text-[#2C3E50] hover:scale-110 active:scale-95'
                        }
                        ${isNext && !showHint && 'animate-pulse-ink'}
                     `}
                     style={{ 
                        left: `${node.x}%`, 
                        top: `${node.y}%`,
                        textShadow: isDone ? 'none' : '1px 1px 2px rgba(0,0,0,0.1)'
                     }}
                  >
                     {node.label}
                     
                     {/* 选中的墨迹圈感 */}
                     {!isDone && (
                        <div className={`absolute inset-0 border-4 rounded-full opacity-10 ${isNext ? 'border-blue-400 animate-ping' : 'border-gray-400'}`}></div>
                     )}
                  </button>
               )
            })}

            {/* 底部钢笔/铅笔装饰 */}
            <div className="absolute bottom-4 right-8 text-6xl opacity-10 transform rotate-45 pointer-events-none select-none">
               ✏️
            </div>
         </div>

         <style>{`
            @keyframes draw {
               from { stroke-dashoffset: 1000; }
               to { stroke-dashoffset: 0; }
            }
            .animate-draw {
               animation: draw 0.6s ease-out forwards;
            }
            @keyframes pulse-ink {
               0%, 100% { transform: translate(-50%, -50%) scale(1); filter: drop-shadow(0 0 0px rgba(59,130,246,0)); }
               50% { transform: translate(-50%, -50%) scale(1.15); filter: drop-shadow(0 0 15px rgba(59,130,246,0.4)); }
            }
            .animate-pulse-ink {
               animation: pulse-ink 2s infinite ease-in-out;
               z-index: 20;
            }
         `}</style>
      </div>
   );
};

export default TrailMakingGame;
