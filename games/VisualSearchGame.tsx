import React, { useState, useEffect } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface VisualSearchGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

// --- 使用 Emoji 作为清晰的图标 ---
const ITEMS = [
  { id: 'apple', name: '苹果', emoji: '🍎' },
  { id: 'banana', name: '香蕉', emoji: '🍌' },
  { id: 'bread', name: '面包', emoji: '🍞' },
  { id: 'milk', name: '牛奶', emoji: '🥛' },
  { id: 'water', name: '水滴', emoji: '💧' },
  { id: 'orange', name: '橙子', emoji: '🍊' },
  { id: 'grape', name: '葡萄', emoji: '🍇' },
  { id: 'carrot', name: '胡萝卜', emoji: '🥕' },
];

const VisualSearchGame: React.FC<VisualSearchGameProps> = ({
  onScoreUpdate,
  onCorrect,
  onWrong,
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [gridItems, setGridItems] = useState<{ id: string, itemId: string }[]>([]);
  const [targetItem, setTargetItem] = useState(ITEMS[0]);
  const [level, setLevel] = useState(0);

  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  // 根据难度确定网格大小
  const getGridSize = () => {
    if (isTutorial) return 4; // 2x2
    if (difficulty === GameDifficulty.EASY) return 9; // 3x3
    return 16; // 4x4 for HARD
  };

  // Generate Grid
  const generateLevel = () => {
    const gridSize = getGridSize();

    // Pick random target
    const target = ITEMS[Math.floor(Math.random() * ITEMS.length)];
    setTargetItem(target);

    // Generate items array with exactly 1 target
    const items = [];
    items.push({ id: 'target', itemId: target.id });

    for (let i = 1; i < gridSize; i++) {
      let distractor = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      while (distractor.id === target.id) {
        distractor = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      }
      items.push({ id: `distractor-${i}`, itemId: distractor.id });
    }

    setGridItems(items.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateLevel();
    if (isTutorial) {
      setShowHint(true);
    }
  }, [level, isTutorial, difficulty]);

  // Update hint text when target item changes in tutorial mode
  useEffect(() => {
    if (isTutorial && targetItem) {
      setHintText(<>请在货架上找到：<span className="text-amber-600 font-bold text-2xl">{targetItem.emoji} {targetItem.name}</span></>);
    }
  }, [isTutorial, targetItem]);

  const handleHintConfirm = () => {
    setShowHint(false);
  };

  const handleItemClick = (item: { id: string, itemId: string }) => {
    if (showHint) return;

    if (item.itemId === targetItem.id) {
      onScoreUpdate(10);
      onCorrect();
      if (isTutorial) {
        if (onTutorialPass) onTutorialPass();
      } else {
        setTimeout(() => setLevel(prev => prev + 1), 300);
      }
    } else {
      onScoreUpdate(-5);
      onWrong();
    }
  };

  const gridSize = getGridSize();
  const gridCols = Math.sqrt(gridSize);
  const iconFontSize =
    gridCols === 2
      ? 'clamp(72px, 16vh, 140px)'
      : gridCols === 3
        ? 'clamp(64px, 12vh, 120px)'
        : 'clamp(52px, 10vh, 96px)';

  return (
    <div className="flex flex-col items-center justify-center h-full w-full relative overflow-hidden bg-[#FDF6E3]">

      {isTutorial && showHint && (
        <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {/* Main Content Wrapper */}
      <div className="flex flex-col items-center justify-center w-full max-w-5xl h-full py-6 gap-6 z-10">

        {/* Target Display - 更加拟物化的提示牌 */}
        <div className="relative z-20 flex-none scale-110">
          <div className="bg-white px-10 py-5 rounded-3xl shadow-2xl border-4 border-[#8B4513] flex items-center gap-6 relative">
            {/* 装饰钉 */}
            <div className="absolute top-2 left-2 w-3 h-3 bg-gray-400 rounded-full shadow-inner"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-gray-400 rounded-full shadow-inner"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 bg-gray-400 rounded-full shadow-inner"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 bg-gray-400 rounded-full shadow-inner"></div>

            <span className="text-[#5D4037] font-black text-2xl tracking-widest">请寻找:</span>
            <div className="flex items-center gap-4 bg-[#FFF9E6] px-6 py-3 rounded-2xl border-2 border-[#DEB887]">
              <span className="text-7xl drop-shadow-md">{targetItem.emoji}</span>
              <span className="text-4xl font-black text-[#8B4513]">{targetItem.name}</span>
            </div>
          </div>
        </div>

        {/* Grid Container - 真实的货架布局 */}
        <div className="w-full px-4 flex flex-col items-center flex-1 justify-center min-h-0">

          {/* 货架柜体 - 增加自适应缩放处理 */}
          <div className="relative bg-[#5D4037] p-1 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-[#3D2B1F] w-full max-w-4xl aspect-square flex flex-col overflow-hidden max-h-[60vh]">
            
            {/* 内壁阴影 */}
            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] pointer-events-none z-10"></div>

            {/* 木纹贴图效果 */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
              backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")',
              backgroundSize: '400px'
            }}></div>

            {/* 网格容器 */}
            <div
              className={`
                grid w-full h-full p-4 sm:p-8 relative z-0
                ${gridCols === 2 ? 'grid-cols-2 gap-x-12' : ''}
                ${gridCols === 3 ? 'grid-cols-3 gap-x-8' : ''}
                ${gridCols === 4 ? 'grid-cols-4 gap-x-6' : ''}
              `}
            >
              {/* 货架隔板 (每行一个) */}
              {[...Array(gridCols)].map((_, i) => (
                <div 
                  key={`shelf-${i}`}
                  className="absolute left-0 right-0 h-4 sm:h-8 bg-[#3D2B1F] shadow-[0_4px_10px_rgba(0,0,0,0.5)] z-0"
                  style={{ 
                    top: `${((i + 1) / gridCols) * 100}%`,
                    transform: 'translateY(-50%)'
                  }}
                >
                  {/* 隔板前沿装饰 */}
                  <div className="absolute top-0 left-0 right-0 h-1 sm:h-2 bg-[#8B4513] opacity-50"></div>
                </div>
              ))}

              {gridItems.map((item, index) => {
                const itemData = ITEMS.find(i => i.id === item.itemId);
                
                return (
                  <div key={item.id} className="relative flex flex-col items-center justify-end pb-2 sm:pb-4 h-full min-h-0">
                    <button
                      onClick={() => handleItemClick(item)}
                      className="
                        group relative w-full h-full
                        flex items-center justify-center
                        transition-all duration-200
                        hover:scale-110 active:scale-95
                        z-20
                      "
                      aria-label={`货架物品 ${itemData?.name || ''}`}
                    >
                      {/* 物品图标 - 使用 clamp 确保在小屏幕下自动缩小，并确保不超出容器 */}
                      <span 
                        className="drop-shadow-[0_15px_15px_rgba(0,0,0,0.4)] transition-transform duration-300 select-none pointer-events-none"
                        style={{
                          fontSize: iconFontSize,
                          lineHeight: 1
                        }}
                      >
                        {itemData?.emoji}
                      </span>

                      {/* 悬停光晕 */}
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity"></div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualSearchGame;
