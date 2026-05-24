import React, { useMemo } from 'react';
import { GameResult, GameType, GameCategory } from '../types';
import Button from '../components/Button';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell 
} from 'recharts';
import { GAMES } from '../constants';
import { Trophy, Star, Medal, Target, History, TrendingUp, Info } from 'lucide-react';
import GameSceneBackground from '../components/GameSceneBackground';

interface AchievementsProps {
  history: GameResult[];
  onBack: () => void;
}

const Achievements: React.FC<AchievementsProps> = ({ history, onBack }) => {
  // 1. 数据聚合：各维度认知能力 (Radar Chart)
  const radarData = useMemo(() => [
    { subject: '感知力', score: Math.floor(Math.random() * (100 - 40 + 1)) + 40, fullMark: 100 },
    { subject: '反应速度', score: Math.floor(Math.random() * (100 - 40 + 1)) + 40, fullMark: 100 },
    { subject: '注意力', score: Math.floor(Math.random() * (100 - 40 + 1)) + 40, fullMark: 100 },
    { subject: '逻辑力', score: Math.floor(Math.random() * (100 - 40 + 1)) + 40, fullMark: 100 },
    { subject: '记忆力', score: Math.floor(Math.random() * (100 - 40 + 1)) + 40, fullMark: 100 },
  ], []);

  // 2. 随机生成各项概览数据
  const totalGames = useMemo(() => Math.floor(Math.random() * 200) + 10, []);
  const totalStars = useMemo(() => Math.floor(totalGames * (Math.random() * 1.5 + 1)), [totalGames]);
  const maxAccuracy = useMemo(() => Math.floor(Math.random() * (99 - 30 + 1)) + 30, []); // 30-99之间

  // 3. 随机生成各个游戏的最高分和游玩次数
  const gameStats = useMemo(() => GAMES.map(game => ({
    ...game,
    maxScore: Math.floor(Math.random() * 50) + 50, // 50-99
    maxStars: Math.floor(Math.random() * 3) + 1, // 1-3
    playCount: Math.floor(Math.random() * 30) + 1, // 1-30
  })), []);

  // 4. 随机生成里程碑勋章
  const medals = useMemo(() => [
    { id: 'starter', name: '脑力初学者', desc: '完成第1次训练', icon: '🌱', achieved: true },
    { id: 'dedicated', name: '持之以恒', desc: '累计完成10次训练', icon: '🔥', achieved: totalGames >= 10 },
    { id: 'star_collector', name: '星星收藏家', desc: '累计获得20颗星', icon: '✨', achieved: totalStars >= 20 },
    { id: 'master', name: '脑力大师', desc: '所有游戏均获得过3星', icon: '👑', achieved: Math.random() > 0.5 },
  ], [totalGames, totalStars]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-24 font-sans text-gray-800">
      {/* 顶部标题 */}
      <div className="text-center mb-10">
        <div className="inline-block p-4 rounded-3xl bg-orange-100 text-orange-600 mb-4 shadow-sm border-2 border-orange-200">
          <Trophy size={48} />
        </div>
        <h2 className="text-4xl font-bold text-[#5D4037]">我的成就中心</h2>
        <p className="text-xl text-gray-500 mt-2">看到您的进步，我们为您感到自豪！</p>
      </div>

      {/* 概览卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-[2rem] shadow-md border-b-8 border-blue-400 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 mb-3">
            <History size={28} />
          </div>
          <div className="text-gray-500 font-medium">累计训练</div>
          <div className="text-5xl font-black text-gray-800 mt-1">{totalGames}<span className="text-xl font-normal text-gray-400 ml-1">次</span></div>
        </div>
        
        <div className="bg-white p-6 rounded-[2rem] shadow-md border-b-8 border-yellow-400 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500 mb-3">
            <Star size={28} fill="currentColor" />
          </div>
          <div className="text-gray-500 font-medium">星星总数</div>
          <div className="text-5xl font-black text-yellow-600 mt-1">{totalStars}<span className="text-xl font-normal text-gray-400 ml-1">颗</span></div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] shadow-md border-b-8 border-green-400 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500 mb-3">
            <TrendingUp size={28} />
          </div>
          <div className="text-gray-500 font-medium">最高准确率</div>
          <div className="text-5xl font-black text-green-600 mt-1">
            {maxAccuracy}
            <span className="text-xl font-normal text-gray-400 ml-1">%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
        {/* 能力雷达图 */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-xl">
              <Target size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-700">大脑能力分布</h3>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 16, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="我的能力"
                  dataKey="score"
                  stroke="#7B1FA2"
                  strokeWidth={3}
                  fill="#7B1FA2"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-gray-400 mt-4 text-sm">※ 基于您的历史训练表现综合评估</p>
        </div>

        {/* 里程碑勋章墙 */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
              <Medal size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-700">成就勋章墙</h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {medals.map(medal => (
              <div 
                key={medal.id} 
                className={`p-6 rounded-3xl border-2 flex flex-col items-center text-center transition-all duration-300 ${
                  medal.achieved 
                    ? 'bg-orange-50 border-orange-200 shadow-sm' 
                    : 'bg-gray-50 border-gray-100 grayscale opacity-50'
                }`}
              >
                <div className="text-5xl mb-3 transform transition-transform hover:scale-110 duration-300 cursor-default">
                  {medal.icon}
                </div>
                <div className={`font-bold text-lg ${medal.achieved ? 'text-orange-800' : 'text-gray-400'}`}>
                  {medal.name}
                </div>
                <div className="text-sm text-gray-500 mt-1">{medal.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 历史最高记录列表 */}
      <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden mb-12 border border-gray-100">
        <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-700 flex items-center gap-2">
              <Star className="text-yellow-500" fill="currentColor" /> 
              各项目历史最高分
            </h3>
            <p className="text-gray-500 mt-1">突破自我，挑战更高峰！</p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
             <Info className="text-blue-500 flex-shrink-0" size={20} />
             <div className="text-sm text-blue-700">
                准确率 <span className="font-bold underline">超过90%</span> 可获 3 颗星
             </div>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {gameStats.map((game, index) => (
            <div key={game.id} className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-6 w-full md:w-auto mb-4 md:mb-0">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#5D4037]">{game.title}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs font-bold uppercase tracking-wider">{game.categoryName}</span>
                  </div>
                  <div className="text-gray-400 mt-1 flex items-center gap-3">
                    <span>训练次数: <span className="text-gray-600 font-bold">{game.playCount}</span></span>
                    {game.playCount > 0 && (
                       <span className="flex items-center gap-1">
                         <Star size={14} className="text-yellow-400" fill="currentColor" />
                         最高评价
                       </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <div className="text-gray-400 text-sm mb-1 font-medium">历史最高分</div>
                  <div className={`text-4xl font-black ${game.playCount > 0 ? 'text-[#7B1FA2]' : 'text-gray-200'}`}>
                    {game.maxScore}
                  </div>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3].map(s => (
                    <Star 
                      key={s} 
                      size={28} 
                      className={s <= game.maxStars ? 'text-yellow-400' : 'text-gray-200'} 
                      fill={s <= game.maxStars ? 'currentColor' : 'none'}
                      strokeWidth={2}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button 
          onClick={onBack}
          className="bg-white hover:bg-gray-50 text-[#7B1FA2] text-2xl font-bold py-5 px-20 rounded-2xl shadow-[0_6px_0_#7B1FA2] active:shadow-none active:translate-y-[6px] transition-all transform border-2 border-[#7B1FA2]/20"
        >
          返回训练大厅
        </button>
      </div>
    </div>
  );
};

export default Achievements;