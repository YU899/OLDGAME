import React, { useState, useEffect } from 'react';
import { ChevronDown, Brain, User, Gamepad2, Timer, Zap, Clock, Search, MessageCircle } from 'lucide-react';
import { GAMES } from '../constants';
import { GameType } from '../types';
import GameSceneBackground from '../components/GameSceneBackground';

interface DashboardProps {
   onStart: () => void;
   embeddedHeight?: number;
}

// Games to cycle through in the hero section
const FEATURED_GAMES = [
   GameType.CORSI_BLOCK,     // 窗花记忆
   GameType.GO_NO_GO,        // 信号指挥官
   GameType.STROOP,          // 颜色判断
   GameType.MENTAL_ROTATION  // 整理收纳
];

const Dashboard: React.FC<DashboardProps> = ({ onStart, embeddedHeight }) => {
   const [bgIndex, setBgIndex] = useState(0);

   // LOGIC UPDATE: Cycle through specific FEATURED games every 3 seconds
   useEffect(() => {
      const interval = setInterval(() => {
         setBgIndex((prev) => (prev + 1) % FEATURED_GAMES.length);
      }, 3000); // Change every 3 seconds
      return () => clearInterval(interval);
   }, []);

   return (
      <div className="flex flex-col w-full font-sans text-[#333]">

         {/* 1. 封面区域 - 全屏高度 */}
         <section
            className={`relative w-full flex flex-col items-center justify-center overflow-hidden bg-gray-800 ${embeddedHeight ? '' : 'h-[calc(100vh-56px)] md:h-[calc(100vh-64px)]'}`}
            style={embeddedHeight ? { height: embeddedHeight } : undefined}
         >

            {/* 背景轮播 (Using actual Game Scenes) */}
            {FEATURED_GAMES.map((gameType, index) => (
               <div
                  key={gameType}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === bgIndex ? 'opacity-100' : 'opacity-0'}`}
               >
                  <GameSceneBackground gameType={gameType} />
                  {/* Dark overlay for text readability */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
               </div>
            ))}

            {/* 内容容器 - FIXED: Increased z-index from 10 to 50 to prevent background overlap */}
            <div className="z-50 relative flex flex-col items-center text-center px-4 w-full max-w-6xl mx-auto -mt-16 md:-mt-20">

               {/* Logo 区域 */}
               <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-4 animate-fade-in-up">
                  {/* Logo Icon */}
                  <div className="text-white transform hover:scale-105 transition-transform duration-500 drop-shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                     <Brain size={100} strokeWidth={2.5} className="md:w-[130px] md:h-[130px]" />
                  </div>

                  {/* Title Text */}
                  <h1 className="text-6xl md:text-8xl text-white tracking-normal leading-none font-bold text-center drop-shadow-[0_4px_2px_rgba(0,0,0,0.5)] font-sans">
                     智慧生活大作战
                  </h1>
               </div>

               {/* Tagline */}
               <h2 className="text-2xl md:text-4xl text-white font-bold mb-16 tracking-wide mt-2 drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]">
                  老年人的专属大脑健身房
               </h2>

               {/* 主按钮 - 橙色大按钮 */}
               <div className="relative group">
                  <button
                     onClick={onStart}
                     className="bg-[#FF9800] hover:bg-[#F57C00] text-white text-3xl md:text-4xl font-bold py-5 px-16 md:px-24 rounded-2xl shadow-[0_8px_0_#BF360C] active:shadow-none active:translate-y-[8px] transition-all transform tracking-wide border-2 border-white/30"
                  >
                     开始脑力训练
                  </button>
               </div>

            </div>

            {/* 底部指示箭头 */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-90 animate-bounce-short cursor-pointer drop-shadow-md z-50" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
               <ChevronDown size={56} strokeWidth={3} className="text-white" />
            </div>
         </section>

         {/* 2. 为什么选择我们 */}
         <section className="bg-white py-24 md:py-32">
            <div className="max-w-6xl mx-auto px-6">
               <h2 className="text-4xl md:text-5xl font-bold text-center text-[#5D4037] mb-20 md:mb-28 tracking-tight">
                  为什么选择智慧生活大作战？
               </h2>

               <div className="space-y-24">
                  {/* Feature 1 */}
                  <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
                     <div className="flex-1 text-center md:text-right order-2 md:order-1">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">让科学变有趣</h3>
                        <p className="text-xl text-gray-600 leading-relaxed font-light">
                           我们结合脑科学原理，将枯燥的认知训练转化为有趣的买菜、做饭游戏，让您在快乐中锻炼大脑。
                        </p>
                     </div>
                     <div className="shrink-0 order-1 md:order-2">
                        <div className="w-48 h-48 md:w-56 md:h-56 bg-[#FAFAFA] rounded-full flex items-center justify-center text-[#7B1FA2] shadow-sm border border-gray-100 group hover:shadow-lg transition-shadow duration-500">
                           <Brain size={80} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-500" />
                        </div>
                     </div>
                     <div className="hidden md:block flex-1 order-3"></div>
                  </div>

                  {/* Feature 2 */}
                  <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
                     <div className="hidden md:block flex-1"></div>
                     <div className="shrink-0">
                        <div className="w-48 h-48 md:w-56 md:h-56 bg-[#FAFAFA] rounded-full flex items-center justify-center text-[#F68B1F] shadow-sm border border-gray-100 group hover:shadow-lg transition-shadow duration-500">
                           <Timer size={80} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-500" />
                        </div>
                     </div>
                     <div className="flex-1 text-center md:text-left">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">轻松锻炼大脑</h3>
                        <p className="text-xl text-gray-600 leading-relaxed font-light">
                           每天只需十分钟，就像晨练一样简单。随时随地，保持大脑活力，预防认知衰退。
                        </p>
                     </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
                     <div className="flex-1 text-center md:text-right order-2 md:order-1">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">感受生活变化</h3>
                        <p className="text-xl text-gray-600 leading-relaxed font-light">
                           提升记忆力、注意力和反应速度，让您在日常生活中记事更牢、算账更快、做事更利索。
                        </p>
                     </div>
                     <div className="shrink-0 order-1 md:order-2">
                        <div className="w-48 h-48 md:w-56 md:h-56 bg-[#FAFAFA] rounded-full flex items-center justify-center text-[#4CAF50] shadow-sm border border-gray-100 group hover:shadow-lg transition-shadow duration-500">
                           <Zap size={80} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-500" />
                        </div>
                     </div>
                     <div className="hidden md:block flex-1 order-3"></div>
                  </div>
               </div>
            </div>
         </section>

         {/* 3. 能力介绍 - 纯色背景+图案 */}
         <section className="bg-[#6D4C41] py-24 px-4 relative overflow-hidden shadow-inner">
            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
               style={{
                  backgroundImage: `radial-gradient(circle, #ffffff 2px, transparent 2.5px)`,
                  backgroundSize: '30px 30px'
               }}>
            </div>

            <div className="max-w-7xl mx-auto relative z-10 text-center">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 tracking-wide">
                  全面锻炼核心脑力
               </h2>
               <p className="text-white/90 text-xl mb-16 max-w-3xl mx-auto leading-relaxed font-light">
                  大脑潜力无限。我们的游戏专为老年人设计，针对性提升五大核心认知功能。
               </p>

               <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                  <SkillIcon color="bg-[#F68B1F]" icon={<Brain size={48} strokeWidth={2} />} label="记忆力" />
                  <SkillIcon color="bg-[#039BE5]" icon={<Clock size={48} strokeWidth={2} />} label="反应速度" />
                  <SkillIcon color="bg-[#7CB342]" icon={<Zap size={48} strokeWidth={2} />} label="注意力" />
                  <SkillIcon color="bg-[#FDD835]" icon={<Search size={48} strokeWidth={2} />} label="感知力" />
                  <SkillIcon color="bg-[#E53935]" icon={<MessageCircle size={48} strokeWidth={2} />} label="逻辑力" />
               </div>
            </div>
         </section>

         {/* 4. 数据统计 */}
         <section className="bg-[#8BC34A] py-24 relative overflow-hidden">
            {/* Simple Wave Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
               style={{
                  backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
                  backgroundSize: '20px 20px'
               }}></div>

            <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
               <h2 className="text-4xl font-bold text-white mb-16 drop-shadow-md tracking-wide">平台数据</h2>

               <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-20">
                  <StatCard number="100,000+" label="活跃长辈" icon={<User size={48} strokeWidth={2} />} />
                  <StatCard number="1.5M+" label="训练次数" icon={<Gamepad2 size={48} strokeWidth={2} />} />
                  <StatCard number="50,000+" label="训练小时" icon={<Timer size={48} strokeWidth={2} />} />
               </div>

               <div className="text-center">
                  <button
                     onClick={onStart}
                     className="bg-[#F68B1F] hover:bg-[#E67A0F] text-white text-2xl font-bold py-4 px-12 rounded-2xl shadow-lg border-b-[6px] border-[#C05D05] active:border-b-0 active:translate-y-[6px] transition-all tracking-wider"
                  >
                     立即开始体验
                  </button>
               </div>
            </div>
         </section>

         {/* 5. 用户评价 */}
         <section className="bg-white py-24">
            <div className="max-w-5xl mx-auto px-4 text-center">
               <h2 className="text-3xl font-bold text-[#5D4037] mb-16 tracking-wide">用户评价</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <Testimonial
                     name="王叔叔，68岁"
                     stars={5}
                     text="这可能是我玩过的最好的免费脑力游戏！字大清晰，很适合我们老年人，操作也很简单。"
                  />
                  <Testimonial
                     name="李阿姨，72岁"
                     stars={5}
                     text="自从开始在线脑力训练，我真的感觉到记性变好了，买菜算账都快了，孙子都夸我！"
                  />
               </div>
            </div>
         </section>

         {/* 6. 页脚 */}
         <section className="bg-[#4E342E] text-white py-16 px-6 border-t-8 border-[#3E2723]">
            <div className="max-w-5xl mx-auto">
               <h2 className="text-3xl font-bold mb-12 text-center tracking-wide">常见问题</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mb-16">
                  <div>
                     <h4 className="font-bold text-xl mb-3 text-[#FFCC80]">什么是脑力训练？</h4>
                     <p className="opacity-80 text-base leading-relaxed font-light">脑力训练是指使用科学设计的数字练习（也称为脑力游戏）来刺激大脑活动，旨在维持和提高认知能力。</p>
                  </div>
                  <div>
                     <h4 className="font-bold text-xl mb-3 text-[#FFCC80]">真的有效吗？</h4>
                     <p className="opacity-80 text-base leading-relaxed font-light">基于神经可塑性原理，持续的针对性训练已被证明可以改善老年人的认知表现，延缓衰退。</p>
                  </div>
               </div>

               <div className="border-t border-white/10 pt-8 text-center text-sm opacity-50 flex flex-col md:flex-row justify-center gap-6 font-light">
                  <span>© 2025 智慧生活大作战</span>
                  <a href="#" className="hover:text-white transition-colors">隐私政策</a>
                  <a href="#" className="hover:text-white transition-colors">服务条款</a>
                  <a href="#" className="hover:text-white transition-colors">联系我们</a>
               </div>
            </div>
         </section>

      </div>
   );
};

// --- Helper Components ---

const SkillIcon: React.FC<{ color: string; icon: React.ReactNode; label: string }> = ({ color, icon, label }) => (
   <div className="flex flex-col items-center gap-3 group cursor-pointer">
      <div className={`${color} w-24 h-24 md:w-28 md:h-28 rounded-3xl flex items-center justify-center text-white border-[5px] border-white/40 shadow-xl transform rotate-3 group-hover:rotate-0 transition-all duration-300 group-hover:scale-110`}>
         {icon}
      </div>
      <span className="text-white font-bold text-lg mt-2 drop-shadow-md group-hover:text-[#FFCC80] transition-colors tracking-wide">{label}</span>
   </div>
);

const StatCard: React.FC<{ number: string; label: string; icon: React.ReactNode }> = ({ number, label, icon }) => (
   <div className="bg-white rounded-2xl p-8 text-center shadow-xl border-b-4 border-gray-100 w-64 transform hover:-translate-y-2 transition-transform duration-300">
      <div className="text-5xl mb-6 text-gray-700 flex justify-center">{icon}</div>
      <div className="text-3xl font-black text-[#0288D1] mb-2 tracking-tight">{number}</div>
      <div className="text-gray-400 font-bold uppercase tracking-widest text-xs">{label}</div>
   </div>
);

const Testimonial: React.FC<{ name: string; stars: number; text: string }> = ({ name, stars, text }) => (
   <div className="bg-[#FFF8E1] p-10 rounded-tr-[3rem] rounded-bl-[3rem] text-left border border-orange-100 shadow-sm relative hover:shadow-md transition-shadow">
      <div className="absolute -top-4 -left-2 text-6xl text-orange-200 opacity-50 font-serif">"</div>
      <div className="flex text-[#FBC02D] mb-5 text-xl">
         {'★'.repeat(stars)}
      </div>
      <p className="text-gray-700 italic mb-6 text-xl leading-relaxed relative z-10 font-light">{text}</p>
      <div className="font-bold text-[#5D4037] text-right border-t border-orange-200 pt-4 tracking-wide">- {name}</div>
   </div>
);

export default Dashboard;
