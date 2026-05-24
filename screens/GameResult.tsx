import React from 'react';
import { GameResult } from '../types';
import Button from '../components/Button';
import { Star, RefreshCw, Home } from 'lucide-react';
import { GAMES } from '../constants';

interface GameResultProps {
  result: GameResult;
  onReplay: () => void;
  onHome: () => void;
}

const GameResultScreen: React.FC<GameResultProps> = ({ result, onReplay, onHome }) => {
  const gameConfig = GAMES.find(g => g.id === result.gameType);
  
  const accuracy = result.totalCount > 0 
    ? Math.round((result.correctCount / result.totalCount) * 100) 
    : 0;

  const getFeedbackMessage = () => {
    if (result.stars === 3) return "脑力全开！您的能力老当益壮。";
    if (result.stars === 2) return "表现不错！坚持训练更上一层楼。";
    return "热身完毕！再来一局，大脑更灵活。";
  };

  const getPerformanceColor = () => {
    if (result.stars === 3) return "text-orange-500";
    if (result.stars === 2) return "text-green-600";
    return "text-blue-500";
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 flex flex-col items-center">
      <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 w-full text-center relative overflow-visible border-4 border-orange-100">
        
        {/* Floating Stars */}
        <div className="flex justify-center gap-4 -mt-20 mb-8">
           {[1, 2, 3].map((starIdx) => (
             <div 
                key={starIdx} 
                className={`transform transition-all duration-1000 ${starIdx <= result.stars ? 'scale-110' : 'scale-75 opacity-30 grayscale'}`}
                style={{ transitionDelay: `${starIdx * 200}ms` }}
             >
                <div className={`${starIdx <= result.stars ? 'bg-yellow-400' : 'bg-gray-200'} p-4 rounded-full border-4 border-white shadow-lg`}>
                   <Star size={48} className={`${starIdx <= result.stars ? 'text-white' : 'text-gray-400'} fill-current`} />
                </div>
             </div>
           ))}
        </div>

        <h2 className={`text-2xl md:text-4xl font-black mb-4 whitespace-nowrap ${getPerformanceColor()}`}>
          {getFeedbackMessage()}
        </h2>
        <p className="text-gray-500 text-xl mb-8 font-medium">
            您在 <span className="text-gray-800 font-bold">{gameConfig?.title}</span> 中完成了挑战
        </p>

        <div className="grid grid-cols-2 gap-6 mb-10">
           <div className="bg-orange-50 p-6 rounded-[2rem] border-2 border-orange-100 shadow-inner flex flex-col items-center">
              <div className="text-orange-600 font-bold text-lg mb-1">训练得分</div>
              <div className="text-5xl font-black text-primary">{result.score}</div>
           </div>
           <div className="bg-blue-50 p-6 rounded-[2rem] border-2 border-blue-100 shadow-inner flex flex-col items-center">
              <div className="text-blue-600 font-bold text-lg mb-1">完成准确率</div>
              <div className="text-5xl font-black text-blue-600">{accuracy}%</div>
           </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button onClick={onReplay} size="xl" fullWidth className="flex items-center justify-center gap-3 py-6 rounded-[2rem] text-2xl font-black shadow-xl">
            <RefreshCw size={32} /> 再练一次
          </Button>
          <Button onClick={onHome} variant="outline" size="lg" fullWidth className="flex items-center justify-center gap-3 py-4 rounded-[2rem] text-xl font-bold border-2">
            <Home size={24} /> 回主菜单
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameResultScreen;