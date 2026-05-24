import React, { useState, useEffect, useCallback } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface MentalRotationGameProps {
    onScoreUpdate: (points: number) => void;
    onCorrect: () => void;
    onWrong: () => void;
    isTutorial?: boolean;
    onTutorialPass?: () => void;
    difficulty?: GameDifficulty;
}

// --- 收纳物件定义：更符合生活语义 ---
const STORAGE_ITEMS = [
    { id: 'box', name: '收纳箱', emoji: '📦', color: '#FFB74D' },
    { id: 'luggage', name: '行李箱', emoji: '🧳', color: '#4FC3F7' },
    { id: 'book', name: '厚书籍', emoji: '📕', color: '#E57373' },
    { id: 'briefcase', name: '公文包', emoji: '💼', color: '#A1887F' },
    { id: 'toolbox', name: '工具箱', emoji: '🧰', color: '#90A4AE' },
];

const ItemIcon = ({ emoji, rotate = 0, size = "100%", opacity = 1 }) => (
    <div 
        className="flex items-center justify-center transition-all duration-500 ease-out"
        style={{ 
            width: size, 
            height: size, 
            transform: `rotate(${rotate}deg)`,
            opacity: opacity,
            fontSize: 'min(15vw, 120px)',
            filter: opacity < 1 ? 'grayscale(0.5)' : 'drop-shadow(0 10px 15px rgba(0,0,0,0.2))'
        }}
    >
        {emoji}
    </div>
);

const MentalRotationGame: React.FC<MentalRotationGameProps> = ({
    onScoreUpdate,
    onCorrect,
    onWrong,
    isTutorial = false,
    onTutorialPass,
    difficulty = GameDifficulty.EASY
}) => {
    const [targetItem, setTargetItem] = useState(STORAGE_ITEMS[0]);
    const [requiredRotation, setRequiredRotation] = useState(90);
    const [options, setOptions] = useState<{ rotation: number, isCorrect: boolean, id: number }[]>([]);
    const [successId, setSuccessId] = useState<number | null>(null);
    const [wrongId, setWrongId] = useState<number | null>(null);

    const [showHint, setShowHint] = useState(false);
    const [hintText, setHintText] = useState<React.ReactNode>('');
    const [compactMode, setCompactMode] = useState(false);
    const [ultraCompactMode, setUltraCompactMode] = useState(false);

    const generateRound = useCallback(() => {
        const item = STORAGE_ITEMS[Math.floor(Math.random() * STORAGE_ITEMS.length)];
        setTargetItem(item);

        const possibleRotations = [90, 180, 270];
        const rot = possibleRotations[Math.floor(Math.random() * possibleRotations.length)];
        setRequiredRotation(rot);

        const optionCount = difficulty === GameDifficulty.HARD ? 4 : 3;
        const newOptions: { rotation: number, isCorrect: boolean, id: number }[] = [];
        const usedRotations = new Set<number>();

        // 正确选项
        newOptions.push({ rotation: rot, isCorrect: true, id: Math.random() });
        usedRotations.add(rot);

        // 干扰项
        const allRotations = [0, 90, 180, 270];
        while (newOptions.length < optionCount) {
            const r = allRotations[Math.floor(Math.random() * allRotations.length)];
            if (!usedRotations.has(r)) {
                usedRotations.add(r);
                newOptions.push({ rotation: r, isCorrect: false, id: Math.random() });
            }
        }

        setOptions(newOptions.sort(() => Math.random() - 0.5));
        setSuccessId(null);
        setWrongId(null);
    }, [difficulty]);

    useEffect(() => {
        generateRound();
        if (isTutorial) {
            setShowHint(true);
            setHintText(<>请观察<span className="text-[#8B4513] font-bold">收纳位</span>的朝向。<br />在右侧选出<span className="font-bold text-orange-600 underline">旋转后</span>能刚好放入的物品。</>);
        }
    }, [isTutorial, generateRound]);

    const handleOptionClick = (opt: { rotation: number, isCorrect: boolean, id: number }) => {
        if (showHint || successId !== null) return;

        if (opt.isCorrect) {
            setSuccessId(opt.id);
            onScoreUpdate(10);
            onCorrect();
            setTimeout(() => {
                if (isTutorial && onTutorialPass) onTutorialPass();
                else generateRound();
            }, 1000);
        } else {
            setWrongId(opt.id);
            onScoreUpdate(-5);
            onWrong();
            setTimeout(() => setWrongId(null), 500);
        }
    };

    const getRotationHint = (deg: number) => {
        if (deg === 90) return "向右转了 90°";
        if (deg === 180) return "完全倒过来了";
        if (deg === 270) return "向左转了 90°";
        return "";
    };

    useEffect(() => {
        const updateCompactMode = () => {
            const height = window.innerHeight;
            setUltraCompactMode(height <= 760);
            setCompactMode(height <= 860);
        };
        updateCompactMode();
        window.addEventListener('resize', updateCompactMode);
        return () => window.removeEventListener('resize', updateCompactMode);
    }, []);

    return (
        <div className={`flex flex-col items-center justify-center h-full w-full relative overflow-auto bg-[#FDF6E3] ${ultraCompactMode ? 'py-2' : compactMode ? 'py-3' : ''}`}>
            {/* 背景纹理：温馨的地板感 */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `repeating-linear-gradient(0deg, #8B4513 0px, #8B4513 2px, transparent 2px, transparent 100px)`,
                }}>
            </div>

            {isTutorial && showHint && (
                <TutorialModal message={hintText} onConfirm={() => setShowHint(false)} />
            )}

            <div className={`flex flex-col md:flex-row items-center justify-center w-full max-w-5xl z-10 ${ultraCompactMode ? 'gap-3 md:gap-4 px-3 md:px-4 py-2 md:py-3' : compactMode ? 'gap-4 md:gap-6 px-3 md:px-5 py-3 md:py-4' : 'gap-6 md:gap-8 px-4 md:px-6 py-4 md:py-6'}`}>
                
                {/* 左侧：收纳目标区 */}
                <div className="flex-none flex flex-col items-center group w-full md:w-auto">
                    <div className={`bg-[#8B4513] text-white rounded-full font-bold shadow-lg ${ultraCompactMode ? 'mb-2 px-4 py-1 text-sm' : compactMode ? 'mb-3 px-5 py-1.5 text-base' : 'mb-4 px-6 py-2 text-lg'}`}>
                        待收纳位置
                    </div>
                    <div className={`bg-white/80 backdrop-blur-md rounded-[2.5rem] border-4 border-[#DEB887] shadow-2xl relative ${ultraCompactMode ? 'p-3 md:p-4' : compactMode ? 'p-4 md:p-5' : 'p-6 md:p-8'}`}>
                        
                        {/* 收纳槽视觉 */}
                        <div className={`flex items-center justify-center bg-[#F5F5F5] rounded-[2rem] border-4 border-dashed border-[#BCAA91] relative overflow-hidden ${ultraCompactMode ? 'w-36 h-36 md:w-44 md:h-44' : compactMode ? 'w-40 h-40 md:w-52 md:h-52' : 'w-48 h-48 md:w-60 md:h-60'}`}>
                            <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent"></div>
                            <ItemIcon emoji={targetItem.emoji} rotate={requiredRotation} opacity={0.2} />
                            
                            {/* 辅助装饰 */}
                            <div className="absolute bottom-4 text-[#BCAA91] font-bold tracking-widest text-sm uppercase">放入此槽位</div>
                        </div>
                        
                        <div className={`text-center ${ultraCompactMode ? 'mt-3' : compactMode ? 'mt-4' : 'mt-6'}`}>
                            <span className={`text-[#8B4513] font-black bg-orange-100 rounded-lg ${ultraCompactMode ? 'text-sm px-3 py-1' : compactMode ? 'text-base px-3 py-1' : 'text-xl px-4 py-1'}`}>
                                {getRotationHint(requiredRotation)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* 中间指示 */}
                <div className="hidden md:flex flex-col items-center">
                    <div className="w-1 h-24 bg-gradient-to-b from-[#DEB887] to-transparent rounded-full"></div>
                    <div className="text-4xl my-4 opacity-30">🔍</div>
                    <div className="w-1 h-24 bg-gradient-to-t from-[#DEB887] to-transparent rounded-full"></div>
                </div>

                {/* 右侧：选项区 */}
                <div className="flex-1 w-full max-w-xl md:max-w-2xl">
                    <div className={`grid ${options.length === 4 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'} ${ultraCompactMode ? 'gap-2.5 md:gap-3' : compactMode ? 'gap-3 md:gap-4' : 'gap-4 md:gap-6'}`}>
                        {options.map((opt) => (
                            <button
                                key={opt.id}
                                onClick={() => handleOptionClick(opt)}
                                className={`
                                    relative aspect-square rounded-[2rem] ${ultraCompactMode ? 'p-2.5 md:p-3' : compactMode ? 'p-3 md:p-4' : 'p-4 md:p-5'}
                                    bg-white border-4 transition-all duration-300
                                    flex items-center justify-center shadow-xl
                                    hover:scale-105 active:scale-95
                                    ${successId === opt.id 
                                        ? 'border-green-500 bg-green-50 shadow-[0_0_30px_rgba(34,197,94,0.4)]' 
                                        : (wrongId === opt.id ? 'border-red-500 bg-red-50 animate-shake' : 'border-[#DEB887] hover:border-orange-400')
                                    }
                                `}
                            >
                                <div className={`w-full h-full flex items-center justify-center transition-transform duration-700 ${successId === opt.id ? 'scale-110' : ''}`}>
                                    <ItemIcon emoji={targetItem.emoji} rotate={opt.rotation} />
                                </div>

                                {successId === opt.id && (
                                    <div className="absolute -top-4 -right-4 bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce">
                                        ✓
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-8px); }
                    75% { transform: translateX(8px); }
                }
                .animate-shake {
                    animation: shake 0.4s ease-in-out;
                }
            `}</style>
        </div>
    );
};

export default MentalRotationGame;
