import React, { useState, useRef, useEffect } from 'react';
import { GameType } from '../types';
import { GAMES } from '../constants';

interface CardStackGameSelectionProps {
  onSelectGame: (game: GameType) => void;
}

const CardStackGameSelection: React.FC<CardStackGameSelectionProps> = ({ onSelectGame }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);

  const currentGame = GAMES[currentIndex];

  // 鼠标滚轮切换
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY > 0 && currentIndex < GAMES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else if (e.deltaY < 0 && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // 拖拽开始
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
  };

  // 拖拽中
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const offset = e.clientX - startXRef.current;
    setDragOffset(offset);
  };

  // 拖拽结束
  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // 根据拖拽距离决定是否切换卡片
    if (dragOffset > 100 && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else if (dragOffset < -100 && currentIndex < GAMES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
    setDragOffset(0);
  };

  // 键盘切换
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < GAMES.length - 1) {
        setCurrentIndex(prev => prev + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FBE9D0] via-[#F7E0C2] to-[#F2D6AF] relative overflow-hidden">
      <div className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(255,255,255,0.55), transparent 55%),
            radial-gradient(circle at 80% 30%, rgba(255,255,255,0.4), transparent 60%),
            radial-gradient(circle at 50% 80%, rgba(255,255,255,0.35), transparent 60%)
          `
        }}
      />

      {/* 标题 */}
      <div className="text-center pt-10 pb-6 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-[#6B4E3D] mb-3 drop-shadow-sm">
          选择您的训练游戏
        </h1>
        <p className="text-lg md:text-xl text-[#6B4E3D]/80">
          滑动卡片查看更多游戏
        </p>
      </div>

      {/* 卡片堆叠容器 */}
      <div
        ref={containerRef}
        className="relative h-[520px] md:h-[560px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {GAMES.map((game, index) => {
          const offset = index - currentIndex;
          const absOffset = Math.abs(offset);
          const isVisible = absOffset < 3;

          return (
            <div
              key={game.id}
              className="absolute transition-all duration-500 ease-out"
              style={{
                transform: `
                  translateX(${offset * 40 + (isDragging ? dragOffset : 0)}px)
                  translateY(${absOffset * 18}px)
                  scale(${1 - absOffset * 0.07})
                `,
                zIndex: GAMES.length - absOffset,
                opacity: isVisible ? 1 - absOffset * 0.3 : 0,
                pointerEvents: offset === 0 ? 'auto' : 'none',
              }}
            >
              <GameCard game={game} isActive={offset === 0} />
            </div>
          );
        })}
      </div>

      {/* 当前游戏信息 */}
      <div className="text-center mt-6 px-4 relative z-10">
        <div className="max-w-2xl mx-auto bg-[#2F5C4C]/90 backdrop-blur-md rounded-3xl p-8 border-2 border-white/20 shadow-xl">
          <h2 className="text-3xl font-bold text-[#FDF7EE] mb-3">
            {currentGame.title}
          </h2>
          <p className="text-lg text-[#FDF7EE]/85 mb-6">
            {currentGame.description}
          </p>

          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="px-4 py-2 bg-white/20 rounded-full text-[#FDF7EE] font-bold">
              {currentGame.categoryName}
            </span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(star => (
                <span key={star} className="text-2xl">
                  {star <= 4 ? '⭐' : '☆'}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => onSelectGame(currentGame.id)}
            className="bg-gradient-to-r from-[#F4B23A] to-[#E3921D] text-white px-12 py-4 rounded-2xl text-2xl font-bold shadow-2xl hover:scale-105 active:scale-95 transition-transform"
          >
            开始训练 →
          </button>
        </div>
      </div>

      {/* 导航提示 */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-8 text-[#6B4E3D]/70 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">←</span>
          <span>上一个</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">🖱️</span>
          <span>滚轮切换</span>
        </div>
        <div className="flex items-center gap-2">
          <span>下一个</span>
          <span className="text-2xl">→</span>
        </div>
      </div>

      {/* 进度指示器 */}
      <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 flex gap-2">
        {GAMES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-[#E59B22] w-8'
                : 'bg-[#6B4E3D]/30 hover:bg-[#6B4E3D]/45'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// 游戏卡片组件
const GameCard: React.FC<{ game: any; isActive: boolean }> = ({ game, isActive }) => {
  return (
    <div
      className={`
        w-[260px] h-[360px] sm:w-[300px] sm:h-[420px] lg:w-[340px] lg:h-[460px]
        rounded-[28px] overflow-hidden
        bg-gradient-to-br from-[#FFF7ED] to-[#FDE6C2]
        border border-[#F2D2A6]
        shadow-[0_18px_45px_rgba(0,0,0,0.18)]
        transition-all duration-300
        ${isActive ? 'shadow-[0_20px_60px_rgba(235,156,34,0.4)]' : ''}
      `}
    >
      <div className="relative h-full w-full">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(160deg, ${game.borderColor}26, #FFF5E6 70%)`
          }}
        />

        <div className="absolute top-[38%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-[96px] sm:text-[110px] lg:text-[120px] drop-shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
            {game.icon}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#3E2F26]/85 via-[#3E2F26]/40 to-transparent p-6 sm:p-7">
          <div className="mb-2">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-bold">
              {game.categoryName}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
            {game.title}
          </h3>
          <p className="text-white/80 text-sm">
            {game.subtitle}
          </p>
        </div>

        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/35 to-transparent pointer-events-none" />
      </div>
    </div>
  );
};

export default CardStackGameSelection;
