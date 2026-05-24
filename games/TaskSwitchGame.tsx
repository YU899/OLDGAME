import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface TaskSwitchGameProps {
    onScoreUpdate: (points: number) => void;
    onCorrect: () => void;
    onWrong: () => void;
    isTutorial?: boolean;
    onTutorialPass?: () => void;
    difficulty?: GameDifficulty;
    onGameOver?: () => void;
    screenshotScenario?: 'SINK_DIRTY' | 'SINK_CLEAN' | 'CABINET_TILTED' | 'CABINET_STRAIGHT';
}

type TaskSet = 'SINK' | 'CABINET';
type Cleanliness = 'DIRTY' | 'CLEAN';
type Orientation = 'TILTED' | 'STRAIGHT';
type ActionType = 'WASH' | 'SKIP' | 'FIX';

interface DishState {
    cleanliness: Cleanliness;
    orientation: Orientation;
}

const getDishForTask = (taskSet: TaskSet, difficulty: GameDifficulty): DishState => {
    const cleanliness: Cleanliness = Math.random() > 0.5 ? 'DIRTY' : 'CLEAN';
    const orientation: Orientation = Math.random() > 0.5 ? 'TILTED' : 'STRAIGHT';

    if (difficulty === GameDifficulty.EASY && taskSet === 'SINK') {
        return { cleanliness, orientation: 'STRAIGHT' };
    }

    if (difficulty === GameDifficulty.EASY && taskSet === 'CABINET') {
        return { cleanliness: 'CLEAN', orientation };
    }

    return { cleanliness, orientation };
};

const getCorrectAction = (taskSet: TaskSet, dish: DishState): ActionType => {
    if (taskSet === 'SINK') {
        return dish.cleanliness === 'DIRTY' ? 'WASH' : 'SKIP';
    }

    return dish.orientation === 'TILTED' ? 'FIX' : 'SKIP';
};

const TaskSwitchGame: React.FC<TaskSwitchGameProps> = ({
    onScoreUpdate,
    onCorrect,
    onWrong,
    isTutorial = false,
    onTutorialPass,
    difficulty = GameDifficulty.EASY,
    screenshotScenario
}) => {
    const [taskSet, setTaskSet] = useState<TaskSet>('SINK');
    const [dish, setDish] = useState<DishState>({ cleanliness: 'DIRTY', orientation: 'STRAIGHT' });
    const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [taskCounter, setTaskCounter] = useState(0);
    const [actionAnimation, setActionAnimation] = useState<'none' | 'washing' | 'fixing' | 'skipping'>('none');
    const [tutorialStep, setTutorialStep] = useState(0);
    const [showHint, setShowHint] = useState(false);
    const [hintText, setHintText] = useState<React.ReactNode>('');

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearPendingTimeout = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    useEffect(() => {
        return () => clearPendingTimeout();
    }, []);

    const scheduleTimeout = (callback: () => void, delay: number) => {
        clearPendingTimeout();
        timerRef.current = setTimeout(callback, delay);
    };

    const generateNewDish = useCallback((targetTaskSet: TaskSet = taskSet) => {
        setFeedback('none');
        setActionAnimation('none');
        setDish(getDishForTask(targetTaskSet, difficulty));
    }, [difficulty, taskSet]);

    const switchTaskSet = useCallback(() => {
        setIsTransitioning(true);
        scheduleTimeout(() => {
            setTaskSet(prev => {
                const nextTaskSet = prev === 'SINK' ? 'CABINET' : 'SINK';
                setDish(getDishForTask(nextTaskSet, difficulty));
                return nextTaskSet;
            });
            setFeedback('none');
            setActionAnimation('none');
            setIsTransitioning(false);
        }, 800);
    }, [difficulty]);

    const handleTutorialStep = useCallback(() => {
        setShowHint(true);

        switch (tutorialStep) {
            case 0:
                setTaskSet('SINK');
                setDish({ cleanliness: 'DIRTY', orientation: 'STRAIGHT' });
                setHintText(<>现在是<span className="text-blue-600 font-bold">【水槽模式】</span>：<br />盘子是<span className="text-amber-800 font-bold">脏</span>的，请点击左侧<span className="text-blue-500 font-bold">“清洗”</span>。</>);
                break;
            case 1:
                setTaskSet('SINK');
                setDish({ cleanliness: 'CLEAN', orientation: 'STRAIGHT' });
                setHintText(<>现在仍是<span className="text-blue-600 font-bold">【水槽模式】</span>：<br />盘子已经<span className="text-green-600 font-bold">净</span>了，请点击中间<span className="text-gray-500 font-bold">“无需处理”</span>。</>);
                break;
            case 2:
                setTaskSet('CABINET');
                setDish({ cleanliness: 'CLEAN', orientation: 'TILTED' });
                setHintText(<>现在切换到<span className="text-purple-600 font-bold">【碗柜模式】</span>：<br />盘子是<span className="text-amber-900 font-bold">歪</span>的，请点击右侧<span className="text-purple-500 font-bold">“扶正”</span>。</>);
                break;
            default:
                setTaskSet('CABINET');
                setDish({ cleanliness: 'CLEAN', orientation: 'STRAIGHT' });
                setHintText(<>现在仍是<span className="text-purple-600 font-bold">【碗柜模式】</span>：<br />盘子已经<span className="text-green-600 font-bold">正</span>了，请点击中间<span className="text-gray-500 font-bold">“无需处理”</span>。</>);
                break;
        }
    }, [tutorialStep]);

    useEffect(() => {
        if (screenshotScenario) return;

        clearPendingTimeout();

        if (isTutorial) {
            handleTutorialStep();
        } else {
            generateNewDish();
        }
    }, [isTutorial, tutorialStep, screenshotScenario, generateNewDish, handleTutorialStep]);

    useEffect(() => {
        if (!screenshotScenario) return;

        clearPendingTimeout();
        setShowHint(false);
        setFeedback('none');
        setIsTransitioning(false);
        setActionAnimation('none');
        setTaskCounter(0);
        setTutorialStep(0);

        if (screenshotScenario === 'SINK_DIRTY') {
            setTaskSet('SINK');
            setDish({ cleanliness: 'DIRTY', orientation: 'STRAIGHT' });
            return;
        }

        if (screenshotScenario === 'SINK_CLEAN') {
            setTaskSet('SINK');
            setDish({ cleanliness: 'CLEAN', orientation: 'STRAIGHT' });
            return;
        }

        if (screenshotScenario === 'CABINET_TILTED') {
            setTaskSet('CABINET');
            setDish({ cleanliness: 'CLEAN', orientation: 'TILTED' });
            return;
        }

        setTaskSet('CABINET');
        setDish({ cleanliness: 'CLEAN', orientation: 'STRAIGHT' });
    }, [screenshotScenario]);

    const handleAction = (type: ActionType) => {
        if (screenshotScenario) return;
        if (showHint || isTransitioning || feedback !== 'none') return;

        const isCorrect = type === getCorrectAction(taskSet, dish);

        if (isTutorial) {
            if (!isCorrect) {
                setFeedback('wrong');
                scheduleTimeout(() => setFeedback('none'), 800);
                return;
            }

            setFeedback('correct');
            setActionAnimation(type === 'WASH' ? 'washing' : type === 'FIX' ? 'fixing' : 'skipping');
            scheduleTimeout(() => {
                setFeedback('none');
                setActionAnimation('none');
                if (tutorialStep >= 3) {
                    onTutorialPass?.();
                } else {
                    setTutorialStep(prev => prev + 1);
                }
            }, 800);
            return;
        }

        if (isCorrect) {
            setFeedback('correct');
            onScoreUpdate(10);
            onCorrect();

            if (type === 'WASH') {
                setActionAnimation('washing');
            } else if (type === 'FIX') {
                setActionAnimation('fixing');
            } else {
                setActionAnimation('skipping');
            }

            scheduleTimeout(() => {
                const threshold = difficulty === GameDifficulty.HARD ? 3 : 4;
                const nextCounter = taskCounter + 1;

                if (nextCounter >= threshold) {
                    setTaskCounter(0);
                    switchTaskSet();
                } else {
                    setTaskCounter(nextCounter);
                    generateNewDish(taskSet);
                }
            }, 800);
        } else {
            setFeedback('wrong');
            onScoreUpdate(-5);
            onWrong();
            scheduleTimeout(() => {
                setFeedback('none');
            }, 1000);
        }
    };

    const statusLabel = taskSet === 'SINK'
        ? (dish.cleanliness === 'DIRTY' ? '脏' : '净')
        : (dish.orientation === 'TILTED' ? '歪' : '正');

    const statusTone = statusLabel === '脏' || statusLabel === '歪'
        ? 'bg-amber-600 text-white'
        : 'bg-green-500 text-white';

    return (
        <div className={`flex flex-col items-center h-full w-full relative overflow-hidden transition-colors duration-1000 ${taskSet === 'SINK' ? 'bg-[#E3F2FD]' : 'bg-[#F3E5F5]'}`}>
            {isTutorial && showHint && (
                <TutorialModal
                    message={hintText}
                    onConfirm={() => setShowHint(false)}
                />
            )}

            <div className={`
                absolute top-3 left-1/2 -translate-x-1/2 z-40 px-5 py-2 rounded-full shadow-xl border-2 flex items-center gap-3 transition-all duration-700
                ${taskSet === 'SINK' ? 'bg-white border-blue-200 text-blue-800' : 'bg-white border-purple-200 text-purple-800'}
                ${isTransitioning ? 'opacity-0 scale-90 -translate-y-full' : 'opacity-100 scale-100 translate-y-0'}
            `}>
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-2xl shadow-inner">
                    {taskSet === 'SINK' ? '🚰' : '🍶'}
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">当前模式</span>
                    <span className="text-xl font-black tracking-tight">
                        {taskSet === 'SINK' ? '水槽模式' : '碗柜模式'}
                    </span>
                </div>
            </div>

            <div className={`flex-1 flex items-center justify-center w-full relative z-10 transition-all duration-700 ${isTransitioning ? 'opacity-0 blur-xl' : 'opacity-100 blur-0'}`}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {taskSet === 'SINK' ? (
                        <>
                            <div className="absolute inset-x-[12%] bottom-[16%] h-[28%] rounded-[3rem] bg-gradient-to-b from-slate-200 to-slate-300 border-[10px] border-slate-400 shadow-[inset_0_20px_30px_rgba(255,255,255,0.45),0_25px_45px_rgba(0,0,0,0.12)]"></div>
                            <div className="absolute inset-x-[20%] bottom-[23%] h-[12%] rounded-[2rem] bg-blue-200/55 blur-xl"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-1/2 bg-blue-200/20 rounded-full blur-[100px]"></div>
                        </>
                    ) : (
                        <div className="w-full h-full grid grid-cols-3 grid-rows-2 gap-8 p-12 opacity-10">
                            {[...Array(6)].map((_, i) => <div key={i} className="border-4 border-purple-400 rounded-3xl"></div>)}
                        </div>
                    )}
                </div>

                <div className={`
                    relative transition-all duration-500
                    ${actionAnimation === 'skipping' ? 'translate-x-[150%] opacity-0' : 'translate-x-0 opacity-100'}
                `}>
                    <div className={`
                        relative w-48 h-48 md:w-60 md:h-60 rounded-full bg-white shadow-[0_25px_50px_rgba(0,0,0,0.15),inset_0_-8px_15px_rgba(0,0,0,0.05)] border-b-[12px] border-gray-200 flex items-center justify-center transition-all duration-500
                        ${dish.orientation === 'TILTED' && actionAnimation !== 'fixing' ? 'rotate-[35deg]' : 'rotate-0'}
                        ${actionAnimation === 'washing' ? 'animate-wash-shake' : ''}
                        ${actionAnimation === 'fixing' ? 'animate-fix-settle' : ''}
                    `}>
                        <div className="absolute inset-5 rounded-full border-2 border-gray-100 shadow-inner flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
                            {dish.cleanliness === 'DIRTY' && actionAnimation !== 'washing' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-amber-900/5 blur-xl"></div>
                                    <span className="text-8xl md:text-[10rem] drop-shadow-xl transform scale-110">🍲</span>
                                    <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-amber-950/20 rounded-full blur-lg"></div>
                                    <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-amber-900/20 rounded-full blur-xl"></div>
                                </div>
                            )}

                            {dish.cleanliness === 'CLEAN' && (
                                <div className="absolute inset-0 bg-blue-50/10 flex items-center justify-center">
                                    <div className="absolute top-8 left-12 w-20 h-6 bg-white/80 -rotate-45 rounded-full blur-md animate-pulse"></div>
                                    <span className="text-8xl md:text-[10rem] drop-shadow-2xl">🍽️</span>
                                    <div className="absolute bottom-12 right-12 text-4xl animate-ping text-yellow-400">✨</div>
                                    <div className="absolute top-12 left-12 text-2xl animate-bounce text-yellow-200 delay-150">✨</div>
                                </div>
                            )}

                            {actionAnimation === 'washing' && (
                                <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/60 backdrop-blur-sm">
                                    {[...Array(12)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="absolute bg-white/90 rounded-full animate-bubble border border-blue-50"
                                            style={{
                                                width: `${Math.random() * 30 + 10}px`,
                                                height: `${Math.random() * 30 + 10}px`,
                                                left: `${Math.random() * 80 + 10}%`,
                                                top: `${Math.random() * 80 + 10}%`,
                                                animationDelay: `${Math.random() * 0.3}s`
                                            }}
                                        ></div>
                                    ))}
                                    <span className="text-8xl animate-bounce">🧽</span>
                                </div>
                            )}

                            {actionAnimation === 'fixing' && (
                                <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/35 backdrop-blur-[1px]">
                                    <div className="absolute inset-0 flex items-center justify-center text-6xl text-purple-300 animate-pulse">↻</div>
                                    <div className="absolute top-10 left-12 text-3xl text-yellow-300 animate-bounce">✨</div>
                                    <div className="absolute bottom-12 right-12 text-4xl text-yellow-400 animate-ping">✨</div>
                                    <span className="text-7xl">👌</span>
                                </div>
                            )}
                        </div>

                        {feedback !== 'none' && (
                            <div className="absolute inset-0 flex items-center justify-center z-50 animate-pop pointer-events-none">
                                <span className={`text-9xl font-black drop-shadow-[0_0_20px_rgba(255,255,255,1)] ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
                                    {feedback === 'correct' ? '✓' : '✕'}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className={`
                        absolute -bottom-10 left-1/2 -translate-x-1/2 px-8 py-2 rounded-2xl font-black text-2xl shadow-xl transition-all duration-300 border-4 border-white
                        ${statusTone}
                        ${isTransitioning ? 'opacity-0' : 'opacity-100'}
                    `}>
                        {statusLabel}
                    </div>
                </div>
            </div>

            <div className="w-full max-w-4xl px-4 md:px-6 pb-6 md:pb-8 z-50">
                <div className="grid grid-cols-3 gap-3 md:gap-5">
                    <button
                        onClick={() => handleAction('WASH')}
                        disabled={showHint || isTransitioning || feedback !== 'none'}
                        className="group relative bg-gradient-to-b from-blue-400 to-blue-600 border-b-[10px] border-blue-800 py-5 md:py-6 rounded-[2rem] flex flex-col items-center justify-center transition-all active:scale-95 active:translate-y-2 active:shadow-none disabled:opacity-50 shadow-2xl text-white"
                    >
                        <span className="text-5xl mb-2">🧽</span>
                        <span className="text-3xl font-black tracking-widest">清洗</span>
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-black">
                            左侧按钮
                        </div>
                    </button>

                    <button
                        onClick={() => handleAction('SKIP')}
                        disabled={showHint || isTransitioning || feedback !== 'none'}
                        className="group relative bg-white border-4 border-gray-200 hover:border-gray-400 py-5 md:py-6 rounded-[2rem] flex flex-col items-center justify-center transition-all active:scale-95 disabled:opacity-50 shadow-md"
                    >
                        <span className="text-5xl mb-2 transform group-hover:translate-y-[-2px] transition-transform">⏭️</span>
                        <span className="text-3xl font-black text-gray-500 tracking-widest">无需处理</span>
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-100 text-gray-500 px-4 py-1 rounded-full text-sm font-black">
                            中间按钮
                        </div>
                    </button>

                    <button
                        onClick={() => handleAction('FIX')}
                        disabled={showHint || isTransitioning || feedback !== 'none'}
                        className="group relative bg-gradient-to-b from-purple-400 to-purple-600 border-b-[10px] border-purple-800 py-5 md:py-6 rounded-[2rem] flex flex-col items-center justify-center transition-all active:scale-95 active:translate-y-2 active:shadow-none disabled:opacity-50 shadow-2xl text-white"
                    >
                        <span className="text-5xl mb-2">👌</span>
                        <span className="text-3xl font-black tracking-widest">扶正</span>
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-black">
                            右侧按钮
                        </div>
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes wash-shake {
                    0%, 100% { transform: rotate(-2deg) scale(1.05); }
                    50% { transform: rotate(2deg) scale(1.05); }
                }
                .animate-wash-shake { animation: wash-shake 0.2s infinite; }

                @keyframes fix-settle {
                    0% { transform: rotate(18deg) scale(1); }
                    50% { transform: rotate(-4deg) scale(1.03); }
                    100% { transform: rotate(0deg) scale(1); }
                }
                .animate-fix-settle { animation: fix-settle 0.45s ease-out forwards; }
                
                @keyframes bubble {
                    0% { transform: scale(0) translateY(0); opacity: 0; }
                    50% { opacity: 1; }
                    100% { transform: scale(1.5) translateY(-50px); opacity: 0; }
                }
                .animate-bubble { animation: bubble 0.6s ease-out forwards; }
                
                @keyframes pop {
                    0% { transform: scale(0.5); opacity: 0; }
                    50% { transform: scale(1.2); opacity: 1; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-pop { animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
            `}</style>
        </div>
    );
};

export default TaskSwitchGame;
