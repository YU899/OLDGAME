import React from 'react';
import { GameType } from '../types';

interface GameSceneBackgroundProps {
    gameType: GameType;
    children?: React.ReactNode;
    className?: string;
    variant?: 'cover' | 'game';
}

// --- SCENES ---

// Color Match Scene - cover 保留原样，game 使用白底题目卡
const ColorMatchScene = ({ variant }: { variant: 'cover' | 'game' }) => (
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle, #fff 2px, transparent 2px)',
            backgroundSize: '24px 24px'
        }}></div>

        {variant === 'game' ? (
            <div className="relative z-10 rounded-[1.75rem] bg-white px-10 py-6 shadow-[0_12px_32px_rgba(0,0,0,0.22)] border border-white/80">
                <span
                    className="text-6xl font-black tracking-[0.2em] select-none"
                    style={{ color: '#43A047', textShadow: '2px 2px 0px rgba(0,0,0,0.08)' }}
                >
                    白菜
                </span>
            </div>
        ) : (
            <div className="grid grid-cols-2 gap-5 mb-6 transform -rotate-2">
                <div className="w-20 h-20 bg-red-500 rounded-2xl shadow-lg border-2 border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 rounded-xl"></div>
                </div>
                <div className="w-20 h-20 bg-yellow-400 rounded-2xl shadow-lg border-2 border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 rounded-xl"></div>
                </div>
                <div className="w-20 h-20 bg-blue-500 rounded-2xl shadow-lg border-2 border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 rounded-xl"></div>
                </div>
                <div className="w-20 h-20 bg-green-500 rounded-2xl shadow-lg border-2 border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 rounded-xl"></div>
                </div>
            </div>
        )}
    </div>
);

const MahjongScene = () => (
    <div className="absolute inset-0 bg-[#2E7D32] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(#1B5E20 1px, transparent 1px)`, backgroundSize: '4px 4px' }}></div>
        <div className="absolute -bottom-10 -right-10 opacity-50 animate-sway">
            <div className="w-40 h-52 bg-[#FFFDE7] rounded-2xl border-b-[12px] border-[#F57F17] flex items-center justify-center shadow-2xl transform -rotate-12">
                <span className="text-9xl font-serif text-[#2E7D32] font-black opacity-80 select-none">發</span>
            </div>
        </div>
    </div>
);

const DishWashingScene = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden flex items-center justify-center">
        <div className="absolute top-10 left-10 w-8 h-8 bg-blue-400/30 rounded-full blur-sm animate-bounce"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-blue-300/40 rounded-full blur-sm animate-bounce" style={{ animationDelay: '0.5s' }}></div>
        <div className="relative z-10 transform scale-110">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 border-8 border-amber-400 shadow-2xl flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-amber-200 to-amber-300 shadow-inner flex items-center justify-center relative">
                    <div className="absolute top-4 left-6 w-6 h-6 bg-amber-600/40 rounded-full blur-sm"></div>
                    <div className="absolute bottom-6 right-4 w-4 h-4 bg-amber-700/30 rounded-full blur-sm"></div>
                    <span className="text-5xl opacity-40">🍽️</span>
                </div>
            </div>
        </div>
        <div className="absolute bottom-8 left-8 w-12 h-8 bg-blue-400 rounded-lg shadow-lg transform rotate-12 animate-pulse">
            <div className="absolute inset-0 bg-white/20 rounded-lg"></div>
        </div>
        <div className="absolute top-8 right-8 text-4xl animate-pulse">💧</div>
    </div>
);

const SignalScene = () => (
    <div className="absolute inset-0 bg-gray-800 overflow-hidden flex items-center justify-center">
        <div className="w-20 h-44 bg-[#212121] rounded-2xl border-4 border-[#424242] flex flex-col items-center justify-evenly shadow-2xl relative z-10">
            <div className="w-10 h-10 bg-[#B71C1C] rounded-full animate-blink-red shadow-[0_0_10px_#B71C1C]"></div>
            <div className="w-10 h-10 bg-[#F57F17] rounded-full animate-blink-yellow shadow-[0_0_10px_#F57F17]"></div>
            <div className="w-10 h-10 bg-[#00E676] rounded-full animate-blink-green shadow-[0_0_10px_#00E676]"></div>
        </div>
    </div>
);

const ShelfSearchScene = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100 overflow-hidden flex items-center justify-center">
        <div className="relative z-10">
            <div className="w-64 h-48 bg-gradient-to-br from-amber-800 to-amber-900 rounded-lg shadow-2xl border-4 border-amber-700 p-4">
                <div className="w-full h-2 bg-amber-900 rounded mb-4"></div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="w-14 h-14 bg-red-500 rounded-full shadow-lg flex items-center justify-center text-2xl">🍎</div>
                    <div className="w-14 h-14 bg-blue-100 rounded-lg shadow-lg flex items-center justify-center text-2xl border-2 border-blue-300">🥛</div>
                    <div className="w-14 h-14 bg-amber-200 rounded-lg shadow-lg flex items-center justify-center text-2xl">🍞</div>
                </div>
                <div className="w-full h-2 bg-amber-900 rounded mb-4"></div>
                <div className="grid grid-cols-3 gap-3">
                    <div className="w-14 h-14 bg-yellow-300 rounded-full shadow-lg flex items-center justify-center text-2xl">🍌</div>
                    <div className="w-14 h-14 bg-red-600 rounded-full shadow-lg flex items-center justify-center text-2xl">🍅</div>
                    <div className="w-14 h-14 bg-orange-500 rounded-lg shadow-lg flex items-center justify-center text-2xl">🥕</div>
                </div>
            </div>
        </div>
        <div className="absolute top-1/4 right-1/4 text-6xl animate-scan">🔍</div>
    </div>
);

const WindowScene = ({ variant }: { variant: 'cover' | 'game' }) => (
    <div className="absolute inset-0 bg-[#1A237E] overflow-hidden flex items-end justify-center">
        <div className="w-3/4 h-3/4 bg-[#283593] rounded-t-xl grid grid-cols-3 gap-2 p-4 border-t-4 border-[#3949AB]">
            {[...Array(9)].map((_, i) => (
                <div
                    key={i}
                    className={`rounded-sm transition-colors duration-1000 ${
                        variant === 'cover' && i % 2 === 0 ? 'animate-pulse bg-[#FFEB3B]' : 'bg-[#1A237E]'
                    }`}
                ></div>
            ))}
        </div>
    </div>
);

const StorageScene = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-100 overflow-hidden flex items-center justify-center">
        {/* 背景木质纹理 */}
        <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, #8B4513 0px, #8B4513 2px, transparent 2px, transparent 60px)',
            backgroundSize: '100% 60px'
        }}></div>

        <div className="relative z-10 animate-float flex flex-col items-center">
            {/* 旋转的行李箱/箱子图标 */}
            <div className="text-8xl md:text-9xl drop-shadow-2xl animate-spin-slow filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)]">
                🧳
            </div>
            
            {/* 拟物化的底座/托盘 */}
            <div className="w-48 h-4 bg-amber-900/20 rounded-full blur-md -mt-4"></div>
        </div>

        {/* 装饰性小物件 */}
        <div className="absolute top-1/4 right-1/4 text-4xl opacity-20 transform -rotate-12 animate-pulse">📦</div>
        <div className="absolute bottom-1/4 left-1/4 text-3xl opacity-20 transform rotate-12 animate-pulse" style={{ animationDelay: '0.5s' }}>📕</div>
        <div className="absolute top-1/3 left-1/2 text-white/40 text-6xl font-bold animate-spin-slow">
            ↻
        </div>
    </div>
);

const NumberTrailScene = () => (
    <div className="absolute inset-0 bg-[#FDF6E3] overflow-hidden flex items-center justify-center border-l-[40px] border-l-[#FFEBEE]">
        {/* 笔记本线圈视觉 */}
        <div className="absolute left-[-35px] top-0 bottom-0 w-[30px] flex flex-col justify-around py-4 z-20">
            {[...Array(10)].map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-full bg-gradient-to-r from-gray-400 to-gray-200 shadow-inner border border-gray-500/30"></div>
            ))}
        </div>

        {/* 笔记本横线 */}
        <div className="absolute inset-0 opacity-10" style={{ 
            backgroundImage: 'linear-gradient(#8B4513 1px, transparent 1px)', 
            backgroundSize: '100% 30px' 
        }}></div>
        
        {/* 红色页边距线 */}
        <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-red-300 opacity-30"></div>

        <div className="relative z-10 scale-150 transform -rotate-3">
            {/* 连线层 - 模拟手写笔触动画 */}
            <svg className="absolute inset-0 w-48 h-48 pointer-events-none z-10 overflow-visible">
                <path 
                    d="M 20 20 L 100 60 L 40 120" 
                    stroke="#2C3E50" 
                    strokeWidth="3" 
                    fill="none" 
                    strokeLinecap="round" 
                    strokeDasharray="300"
                    strokeDashoffset="300"
                    className="animate-draw-slow"
                />
            </svg>

            {/* 节点层 - 手写字迹 1 -> A -> 2 */}
            <div className="absolute top-0 left-0 font-serif font-black text-4xl text-[#2C3E50] drop-shadow-sm">1</div>
            <div className="absolute top-12 left-24 font-serif font-black text-4xl text-[#2C3E50] drop-shadow-sm opacity-80">A</div>
            <div className="absolute top-28 left-6 font-serif font-black text-4xl text-[#2C3E50] drop-shadow-sm opacity-60">2</div>
        </div>

        {/* 右下角装饰 */}
        <div className="absolute bottom-6 right-6 text-6xl opacity-10 transform rotate-12 animate-sway pointer-events-none">
            ✏️
        </div>

        <style>{`
            @keyframes draw-slow {
                to { stroke-dashoffset: 0; }
            }
            .animate-draw-slow {
                animation: draw-slow 3s ease-in-out infinite;
            }
        `}</style>
    </div>
);


const GameSceneBackground: React.FC<GameSceneBackgroundProps> = ({ gameType, children, className = '', variant = 'cover' }) => {
    const renderBackground = () => {
        switch (gameType) {
            case GameType.STROOP: return <ColorMatchScene variant={variant} />;
            case GameType.N_BACK: return <MahjongScene />;
            case GameType.TASK_SWITCH: return <DishWashingScene />;
            case GameType.GO_NO_GO: return <SignalScene />;
            case GameType.VISUAL_SEARCH: return <ShelfSearchScene />;
            case GameType.CORSI_BLOCK: return <WindowScene variant={variant} />;
            case GameType.MENTAL_ROTATION: return <StorageScene />;
            case GameType.TRAIL_MAKING: return <NumberTrailScene />;
            default: return <div className="bg-gray-200 w-full h-full"></div>;
        }
    };

    return (
        <div className={`absolute inset-0 w-full h-full ${className}`}>
            {renderBackground()}
            {children}
        </div>
    );
};

export default GameSceneBackground;
