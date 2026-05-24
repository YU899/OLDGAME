import React, { useState } from 'react';
import { GameConfig, GameType, GameCategory } from '../types';
import { GAMES } from '../constants';
import { Star } from 'lucide-react';
import GameSceneBackground from '../components/GameSceneBackground';

interface GameSelectionProps {
  onSelectGame: (game: GameType) => void;
}

// BrainGymmer uses these specific categories and colors
const CATEGORIES: { id: GameCategory; label: string; color: string; hex: string }[] = [
  { id: 'Perception', label: '感知力', color: 'bg-yellow-400', hex: '#FDD835' },
  { id: 'Speed', label: '反应速度', color: 'bg-blue-400', hex: '#039BE5' },
  { id: 'Concentration', label: '注意力', color: 'bg-green-500', hex: '#7CB342' },
  { id: 'Logic', label: '逻辑力', color: 'bg-red-500', hex: '#E53935' },
  { id: 'Memory', label: '记忆力', color: 'bg-orange-400', hex: '#FB8C00' },
];

const GameSelection: React.FC<GameSelectionProps> = ({ onSelectGame }) => {
  // Initialize with ALL categories active by default
  const [activeFilters, setActiveFilters] = useState<GameCategory[]>(
    CATEGORIES.map(c => c.id)
  );

  const toggleFilter = (category: GameCategory) => {
    setActiveFilters(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredGames = GAMES.filter(game => activeFilters.includes(game.category));

  return (
    <div className="w-full bg-[#F5F7FA] min-h-screen">
      {/* 1. Header with Title */}
      <div className="bg-white py-8 border-b border-gray-200 shadow-sm sticky top-0 z-40 bg-opacity-95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#7B1FA2] mb-3">脑力训练游戏</h2>
          <p className="text-gray-500 text-lg">选择一个游戏开始您的每日训练</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 pb-24">

        {/* 2. Toggle Filters */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12">
          {CATEGORIES.map((cat) => (
            <ClassicToggleSwitch
              key={cat.id}
              label={cat.label}
              colorClass={cat.color}
              isActive={activeFilters.includes(cat.id)}
              onClick={() => toggleFilter(cat.id)}
            />
          ))}
        </div>

        {/* 3. Game Grid - 4 columns for 8 games */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <CartoonGameCard key={game.id} game={game} onPlay={() => onSelectGame(game.id)} />
          ))}

          {/* Fallback for empty filter results */}
          {filteredGames.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
              <div className="text-6xl mb-4">🕵️‍♂️</div>
              <p className="text-xl">没有选中的游戏分类，请点击上方按钮选择。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Reverted Component: Standard Pill Toggle Switch
const ClassicToggleSwitch: React.FC<{ label: string; colorClass: string; isActive: boolean; onClick: () => void }> = ({ label, colorClass, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center gap-2 cursor-pointer group select-none"
    >
      {/* Switch Body */}
      <div className={`
          w-14 h-8 rounded-full p-1 transition-colors duration-300 relative shadow-sm
          ${isActive ? colorClass : 'bg-gray-300'}
       `}>
        {/* Switch Knob (Circle) */}
        <div className={`
             w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300
             ${isActive ? 'translate-x-6' : 'translate-x-0'}
          `}></div>
      </div>

      {/* Label */}
      <span className={`font-bold text-sm transition-colors ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>
        {label}
      </span>
    </div>
  );
};

const CartoonGameCard: React.FC<{ game: GameConfig; onPlay: () => void }> = ({ game, onPlay }) => {
  return (
    <div
      onClick={onPlay}
      className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
    >
      {/* Render the CSS Scene Background */}
      <GameSceneBackground gameType={game.id} className="transition-transform duration-[3s] group-hover:scale-110 ease-out" />

      {/* Dark Overlay - Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300 z-10"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-5 z-20">
        {/* Top: Category Tag */}
        <div className="self-start bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/20">
          {game.categoryName}
        </div>

        {/* Center: Play Button (Hidden by default, appears on hover) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.5)]">
            <div className="w-0 h-0 border-t-[9px] border-t-transparent border-l-[16px] border-l-[#F57C00] border-b-[9px] border-b-transparent ml-1"></div>
          </div>
        </div>

        {/* Bottom: Info */}
        <div className="transform group-hover:translate-y-[-5px] transition-transform duration-300">
          <h3 className="text-2xl font-black text-white tracking-wide drop-shadow-md mb-1 font-sans">{game.title}</h3>
          <p className="text-white/80 text-xs font-medium tracking-wider mb-2">{game.subtitle}</p>

          <div className="flex items-center gap-1">
            <Star className="text-yellow-400 fill-current w-4 h-4" />
            <Star className="text-yellow-400 fill-current w-4 h-4" />
            <Star className="text-yellow-400 fill-current w-4 h-4" />
            <Star className="text-yellow-400 fill-current w-4 h-4" />
            <Star className="text-yellow-400 w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameSelection;