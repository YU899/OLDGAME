import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './screens/Dashboard';
import GameSelection from './screens/GameSelection';
import GameIntro from './screens/GameIntro';
import GameEngine from './screens/GameEngine';
import GameResultScreen from './screens/GameResult';
import Settings from './screens/Settings';
import Achievements from './screens/Achievements';
import Login from './screens/Login';
import Tests from './screens/Tests';
import About from './screens/About';
import UserFlow from './screens/UserFlow';
import { Screen, GameType, GameResult, UserSettings, GameDifficulty } from './types';
import { GAMES } from './constants';
import NBackGame from './games/NBackGame';
import StroopGame from './games/StroopGame';
import GoNoGoGame from './games/GoNoGoGame';
import TaskSwitchGame from './games/TaskSwitchGame';
import VisualSearchGame from './games/VisualSearchGame';
import CorsiBlockGame from './games/CorsiBlockGame';
import MentalRotationGame from './games/MentalRotationGame';
import TrailMakingGame from './games/TrailMakingGame';
import GameSceneBackground from './components/GameSceneBackground';

// Mock data to pre-populate the achievement system for the user
const MOCK_HISTORY: GameResult[] = [
  { gameType: GameType.STROOP, difficulty: GameDifficulty.EASY, score: 85, correctCount: 9, totalCount: 10, stars: 2, date: '2026-03-25T10:00:00Z' },
  { gameType: GameType.STROOP, difficulty: GameDifficulty.EASY, score: 95, correctCount: 10, totalCount: 10, stars: 3, date: '2026-03-26T14:30:00Z' },
  { gameType: GameType.N_BACK, difficulty: GameDifficulty.EASY, score: 45, correctCount: 5, totalCount: 10, stars: 1, date: '2026-03-27T09:15:00Z' },
  { gameType: GameType.VISUAL_SEARCH, difficulty: GameDifficulty.EASY, score: 90, correctCount: 10, totalCount: 10, stars: 3, date: '2026-03-28T16:20:00Z' },
  { gameType: GameType.MENTAL_ROTATION, difficulty: GameDifficulty.EASY, score: 70, correctCount: 7, totalCount: 10, stars: 2, date: '2026-03-29T11:10:00Z' },
  { gameType: GameType.TRAIL_MAKING, difficulty: GameDifficulty.EASY, score: 80, correctCount: 8, totalCount: 10, stars: 2, date: '2026-03-30T15:45:00Z' },
  { gameType: GameType.CORSI_BLOCK, difficulty: GameDifficulty.EASY, score: 65, correctCount: 6, totalCount: 10, stars: 1, date: '2026-03-31T10:30:00Z' },
  { gameType: GameType.GO_NO_GO, difficulty: GameDifficulty.EASY, score: 75, correctCount: 8, totalCount: 10, stars: 2, date: '2026-04-01T14:00:00Z' },
  { gameType: GameType.TASK_SWITCH, difficulty: GameDifficulty.EASY, score: 55, correctCount: 6, totalCount: 10, stars: 1, date: '2026-04-02T09:00:00Z' },
  { gameType: GameType.STROOP, difficulty: GameDifficulty.HARD, score: 92, correctCount: 10, totalCount: 10, stars: 3, date: '2026-04-02T10:30:00Z' },
  { gameType: GameType.VISUAL_SEARCH, difficulty: GameDifficulty.HARD, score: 88, correctCount: 9, totalCount: 10, stars: 2, date: '2026-04-02T11:15:00Z' },
  { gameType: GameType.N_BACK, difficulty: GameDifficulty.EASY, score: 65, correctCount: 7, totalCount: 10, stars: 2, date: '2026-04-02T12:00:00Z' },
];

const ScreenshotStudio: React.FC<{ history: GameResult[] }> = ({ history }) => {
  const [active, setActive] = useState<string>('NBACK_HARD');
  const [fitToView, setFitToView] = useState(true);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageScale, setStageScale] = useState(1);

  const commonGameProps = {
    onScoreUpdate: () => {},
    onCorrect: () => {},
    onWrong: () => {},
  };

  const GameBgFrame: React.FC<{ gameType: GameType; children: React.ReactNode; variant?: 'cover' | 'game' }> = ({ gameType, children, variant = 'cover' }) => (
    <div className="relative w-full h-full overflow-hidden">
      <GameSceneBackground gameType={gameType} variant={variant} />
      <div className="absolute inset-0">{children}</div>
    </div>
  );

  const scenes: { id: string; title: string; render: () => React.ReactNode }[] = [
    { id: 'NBACK_HARD', title: '记忆麻将（困难：2-back）', render: () => <GameBgFrame gameType={GameType.N_BACK}><NBackGame {...commonGameProps} difficulty={GameDifficulty.HARD} screenshotScenario="HARD_EXAMPLE" /></GameBgFrame> },
    { id: 'STROOP_HARD', title: '颜色判断（困难：6色干扰）', render: () => <GameBgFrame gameType={GameType.STROOP}><StroopGame {...commonGameProps} difficulty={GameDifficulty.HARD} screenshotScenario="HARD_INCONGRUENT" /></GameBgFrame> },
    { id: 'GONOGO_GREEN', title: '信号指挥官（绿灯：Go）', render: () => <GoNoGoGame {...commonGameProps} difficulty={GameDifficulty.EASY} screenshotScenario="GREEN" /> },
    { id: 'GONOGO_RED', title: '信号指挥官（红灯：No-Go）', render: () => <GoNoGoGame {...commonGameProps} difficulty={GameDifficulty.EASY} screenshotScenario="RED" /> },
    { id: 'TASK_SINK', title: '洗碗切换（水槽模式：脏→清洗）', render: () => <TaskSwitchGame {...commonGameProps} difficulty={GameDifficulty.HARD} screenshotScenario="SINK_DIRTY" /> },
    { id: 'TASK_CABINET', title: '洗碗切换（碗柜模式：歪→扶正）', render: () => <TaskSwitchGame {...commonGameProps} difficulty={GameDifficulty.HARD} screenshotScenario="CABINET_TILTED" /> },
    { id: 'CORSI', title: '窗花记忆（观察/复述结构）', render: () => <GameBgFrame gameType={GameType.CORSI_BLOCK} variant="game"><CorsiBlockGame {...commonGameProps} difficulty={GameDifficulty.EASY} /></GameBgFrame> },
    { id: 'VISUAL', title: '货架找物（目标提示+货架网格）', render: () => <VisualSearchGame {...commonGameProps} difficulty={GameDifficulty.EASY} /> },
    { id: 'MENTAL', title: '整理收纳（目标位+多选项）', render: () => <MentalRotationGame {...commonGameProps} difficulty={GameDifficulty.HARD} /> },
    { id: 'TRAIL_HARD', title: '数字连线（困难：1-A连线示例）', render: () => <TrailMakingGame {...commonGameProps} difficulty={GameDifficulty.HARD} screenshotScenario="HARD_SAMPLE" /> },
    { id: 'DASHBOARD', title: '首页（仪表盘）', render: () => <Dashboard onStart={() => {}} /> },
    { id: 'SELECTION', title: '游戏选择页（列表/卡片）', render: () => <GameSelection onSelectGame={() => {}} /> },
    { id: 'ACHIEVEMENTS', title: '成就中心（可视化成就）', render: () => <Achievements history={history} onBack={() => {}} /> },
  ];

  const current = scenes.find(s => s.id === active) || scenes[0];
  const baseWidth = 1440;
  const baseHeight = 900;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      const scale = Math.min(rect.width / baseWidth, rect.height / baseHeight);
      if (Number.isFinite(scale) && scale > 0) setStageScale(scale);
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1220] text-white">
      <div className="sticky top-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="font-black text-lg">截图模式</div>
          <button
            className="bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2 rounded-xl font-bold"
            onClick={() => {
              const url = new URL(window.location.href);
              url.searchParams.delete('screenshots');
              window.location.href = url.toString();
            }}
          >
            退出截图模式
          </button>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="font-black text-lg mb-4">选择要截图的界面</div>
          <div className="grid gap-2">
            {scenes.map(s => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`text-left px-4 py-3 rounded-xl border transition-colors ${
                  active === s.id
                    ? 'bg-[#FF9800] border-[#FFB74D] text-[#1B1B1B]'
                    : 'bg-white/5 hover:bg-white/10 border-white/10'
                }`}
              >
                <div className="font-black">{s.title}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div className="font-black text-lg">{current.title}</div>
            <div className="flex items-center gap-2">
              <button
                className={`px-4 py-2 rounded-xl font-bold border transition-colors ${
                  fitToView
                    ? 'bg-[#FF9800] border-[#FFB74D] text-[#1B1B1B]'
                    : 'bg-white/10 border-white/15 hover:bg-white/15'
                }`}
                onClick={() => setFitToView(true)}
              >
                适配屏幕
              </button>
              <button
                className={`px-4 py-2 rounded-xl font-bold border transition-colors ${
                  !fitToView
                    ? 'bg-[#FF9800] border-[#FFB74D] text-[#1B1B1B]'
                    : 'bg-white/10 border-white/15 hover:bg-white/15'
                }`}
                onClick={() => setFitToView(false)}
              >
                原始尺寸
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            className="w-full h-[calc(100vh-220px)] max-h-[900px] rounded-3xl overflow-hidden bg-black/20 border border-white/10 flex items-start justify-center"
          >
            <div
              className="bg-[#F5F7FA] rounded-3xl overflow-hidden shadow-2xl"
              style={{
                width: baseWidth,
                height: baseHeight,
                transform: fitToView ? `scale(${stageScale})` : 'scale(1)',
                transformOrigin: 'top left',
              }}
            >
              {current.render()}
            </div>
          </div>

          <div className="mt-4 text-sm text-white/70">
            截图建议：开启“适配屏幕”确保无需左右滑动；需要 1440×900 原图时切到“原始尺寸”再用 Capture node screenshot。
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  // STRICT REQUIREMENT: Initial screen MUST be DASHBOARD
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.DASHBOARD);
  const [activeGameType, setActiveGameType] = useState<GameType | null>(null);
  const [activeDifficulty, setActiveDifficulty] = useState<GameDifficulty>(GameDifficulty.EASY);
  const [lastGameResult, setLastGameResult] = useState<GameResult | null>(null);
  const [history, setHistory] = useState<GameResult[]>(MOCK_HISTORY);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [settings, setSettings] = useState<UserSettings>({
    soundEnabled: true,
    musicEnabled: true,
    largeText: false,
  });
  const audioContextRef = useRef<AudioContext | null>(null);
  const musicLoopRef = useRef<number | null>(null);
  const audioUnlockedRef = useRef(false);

  const ensureAudioContext = async () => {
    const AudioContextCtor = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextCtor) return null;
    const ctx = audioContextRef.current ?? new AudioContextCtor();
    audioContextRef.current = ctx;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {}
    }
    audioUnlockedRef.current = ctx.state === 'running';
    return ctx;
  };

  const playCartoonBubbleTapSound = async () => {
    const ctx = await ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [
      { startFreq: 540, endFreq: 980, delay: 0, gain: 0.038, type: 'triangle' as OscillatorType, duration: 0.055 },
      { startFreq: 980, endFreq: 360, delay: 0.028, gain: 0.065, type: 'sine' as OscillatorType, duration: 0.13 },
      { startFreq: 1460, endFreq: 1120, delay: 0.02, gain: 0.014, type: 'sine' as OscillatorType, duration: 0.05 },
      { startFreq: 260, endFreq: 180, delay: 0.03, gain: 0.01, type: 'triangle' as OscillatorType, duration: 0.09 },
    ].forEach(({ startFreq, endFreq, delay, gain: volume, type, duration }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = now + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, startAt);
      osc.frequency.exponentialRampToValueAtTime(endFreq, startAt + duration);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + duration + 0.02);
    });
  };

  const stopBackgroundMusic = () => {
    if (musicLoopRef.current) {
      window.clearInterval(musicLoopRef.current);
      musicLoopRef.current = null;
    }
  };

  const startBackgroundMusic = async () => {
    if (musicLoopRef.current) return;
    const ctx = await ensureAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    const notes = [[523.25, 659.25, 261.63], [587.33, 698.46, 293.66], [659.25, 783.99, 329.63], [587.33, 698.46, 293.66]];
    let index = 0;
    const playBar = () => {
      const [lead, harmony, bass] = notes[index % notes.length];
      index += 1;
      [
        { freq: lead, delay: 0, gain: 0.028, type: 'sine' as OscillatorType, duration: 0.72 },
        { freq: harmony, delay: 0.16, gain: 0.016, type: 'sine' as OscillatorType, duration: 0.56 },
        { freq: bass, delay: 0, gain: 0.012, type: 'triangle' as OscillatorType, duration: 0.82 },
      ].forEach(({ freq, delay, gain: volume, type, duration }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = ctx.currentTime + delay;
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startAt);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + duration + 0.05);
      });
    };
    playBar();
    musicLoopRef.current = window.setInterval(playBar, 950);
  };

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem('brainGameSettings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        if (parsed && typeof parsed === 'object') {
          setSettings(prev => ({ ...prev, ...parsed }));
        }
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error);
    }
  }, []);

  // ISTJ Requirement: Defensive I/O
  // Loading from localStorage must be safe. Corrupted JSON or disabled storage should not crash the app.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('brainGameHistory');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
           setHistory(parsed);
        } else {
           // If storage is empty or empty array, use and save mock data
           saveHistory(MOCK_HISTORY);
        }
      } else {
        // First time initialization
        saveHistory(MOCK_HISTORY);
      }
    } catch (error) {
       console.error("Failed to load history from localStorage:", error);
       // On error, fallback to mock is fine
       setHistory(MOCK_HISTORY);
    }
  }, []);

  const saveHistory = (newHistory: GameResult[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem('brainGameHistory', JSON.stringify(newHistory));
    } catch (error) {
       console.error("Failed to save history to localStorage:", error);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('brainGameSettings', JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error);
    }
  }, [settings]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      ensureAudioContext().then(() => {
        if (currentScreen === Screen.GAME_PLAY && settings.musicEnabled) {
          startBackgroundMusic();
        }
      });
      if (!settings.soundEnabled) return;
      if (!target?.closest('button, [role="button"]')) return;
      playCartoonBubbleTapSound();
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
    };
  }, [currentScreen, settings.soundEnabled, settings.musicEnabled]);

  useEffect(() => {
    if (!settings.musicEnabled || currentScreen !== Screen.GAME_PLAY) {
      stopBackgroundMusic();
      return;
    }
    if (audioUnlockedRef.current) {
      startBackgroundMusic();
    }
    return () => stopBackgroundMusic();
  }, [currentScreen, settings.musicEnabled]);

  const handleStartFromLanding = () => {
    setCurrentScreen(Screen.GAME_SELECTION);
  };

  const [introMode, setIntroMode] = useState<'cover' | 'difficulty'>('cover');

  const handleSelectGame = (gameId: GameType) => {
    setActiveGameType(gameId);
    setIntroMode('cover');
    setCurrentScreen(Screen.GAME_INTRO);
  };

  const handleStartGame = (difficulty: GameDifficulty) => {
    setActiveDifficulty(difficulty);
    setCurrentScreen(Screen.GAME_PLAY);
  };

  const handleFinishGame = (score: number, correctCount: number, totalCount: number) => {
    if (!activeGameType) return;

    const accuracy = totalCount > 0 ? correctCount / totalCount : 0;
    let stars: 1 | 2 | 3 = 1;
    if (accuracy > 0.9) stars = 3;
    else if (accuracy > 0.6) stars = 2;

    const result: GameResult = {
      gameType: activeGameType,
      difficulty: activeDifficulty,
      score,
      correctCount,
      totalCount,
      stars,
      date: new Date().toISOString(),
    };

    setLastGameResult(result);
    saveHistory([...history, result]);
    setIntroMode('difficulty'); // If they replay, go straight to difficulty selection
    setCurrentScreen(Screen.GAME_RESULT);
  };

  const handleExitGame = () => {
    setCurrentScreen(Screen.GAME_SELECTION);
    setActiveGameType(null);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.DASHBOARD:
        return <Dashboard onStart={handleStartFromLanding} />;
      
      case Screen.LOGIN:
        return <Login key="login" onLoginSuccess={() => setCurrentScreen(Screen.GAME_SELECTION)} onNavigate={setCurrentScreen} initialMode="login" />;

      case Screen.REGISTER:
        return <Login key="register" onLoginSuccess={() => setCurrentScreen(Screen.GAME_SELECTION)} onNavigate={setCurrentScreen} initialMode="register" />;
        
      case Screen.GAME_SELECTION:
        return <GameSelection onSelectGame={handleSelectGame} />;
      
      case Screen.GAME_INTRO:
        const game = GAMES.find(g => g.id === activeGameType);
        if (!game) return null;
        return (
          <GameIntro 
            game={game} 
            onStart={handleStartGame} 
            onBack={() => setCurrentScreen(Screen.GAME_SELECTION)} 
            initialMode={introMode}
          />
        );
      
      case Screen.GAME_PLAY:
        if (!activeGameType) return null;
        return (
          <GameEngine 
            gameType={activeGameType} 
            difficulty={activeDifficulty}
            onFinish={handleFinishGame} 
            onExit={handleExitGame} 
          />
        );

      case Screen.GAME_RESULT:
        if (!lastGameResult) return null;
        return (
          <GameResultScreen 
            result={lastGameResult} 
            onReplay={() => setCurrentScreen(Screen.GAME_INTRO)} 
            onHome={() => setCurrentScreen(Screen.GAME_SELECTION)} 
          />
        );

      case Screen.SETTINGS:
        return (
          <Settings 
            settings={settings} 
            onUpdateSettings={setSettings} 
            onBack={() => setCurrentScreen(Screen.GAME_SELECTION)} 
          />
        );

      case Screen.ACHIEVEMENTS:
        return (
          <Achievements 
            history={history} 
            onBack={() => setCurrentScreen(Screen.GAME_SELECTION)} 
          />
        );
      
      case Screen.TESTS:
        return <Tests />;

      case Screen.ABOUT:
        return <About />;

      case Screen.USER_FLOW:
        return (
          <UserFlow
            onBack={() => setCurrentScreen(Screen.GAME_SELECTION)}
          />
        );

      default:
        return <Dashboard onStart={handleStartFromLanding} />;
    }
  };

  const isScreenshotMode = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('screenshots');
  if (isScreenshotMode) {
    return <ScreenshotStudio history={history} />;
  }

  const showGlobalHeader = ![
    Screen.LOGIN,
    Screen.REGISTER,
    Screen.GAME_INTRO,
    Screen.GAME_PLAY,
    Screen.GAME_RESULT,
  ].includes(currentScreen);

  return (
    <div className={`min-h-screen isolate overflow-x-hidden bg-[#F5F7FA] font-sans text-gray-800 ${settings.largeText ? 'text-xl' : ''}`}>
      {/* Sidebar Overlay */}
      <Sidebar
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={setCurrentScreen}
        currentScreen={currentScreen}
      />

      {showGlobalHeader && (
        <Header
          onNavigate={setCurrentScreen}
          currentScreen={currentScreen}
          onToggleMenu={() => setIsMenuOpen(true)}
        />
      )}
      <main>
        {renderScreen()}
      </main>
    </div>
  );
};

export default App;
