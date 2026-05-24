import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronRight, Info, ShieldCheck } from 'lucide-react';
import Dashboard from './Dashboard';
import GameSelection from './GameSelection';
import GameResultScreen from './GameResult';
import Achievements from './Achievements';
import Tests from './Tests';
import About from './About';
import GameIntro from './GameIntro';
import Header from '../components/Header';
import StroopGame from '../games/StroopGame';
import NBackGame from '../games/NBackGame';
import TaskSwitchGame from '../games/TaskSwitchGame';
import GoNoGoGame from '../games/GoNoGoGame';
import VisualSearchGame from '../games/VisualSearchGame';
import CorsiBlockGame from '../games/CorsiBlockGame';
import MentalRotationGame from '../games/MentalRotationGame';
import TrailMakingGame from '../games/TrailMakingGame';
import GameSceneBackground from '../components/GameSceneBackground';
import { GAMES } from '../constants';
import { GameDifficulty, GameResult, GameType, Screen } from '../types';

const PREVIEW_BASE_W = 1440;
const PREVIEW_BASE_H = 900;
const FLOW_CARD_W = 220;
const FLOW_CARD_H = 150;
const PARALLEL_CARD_W = 300;
const PARALLEL_CARD_H = 180;
const FLOW_PREVIEW_GAMES: GameType[] = [
  GameType.STROOP,
  GameType.N_BACK,
  GameType.TASK_SWITCH,
  GameType.GO_NO_GO,
  GameType.VISUAL_SEARCH,
  GameType.CORSI_BLOCK,
  GameType.MENTAL_ROTATION,
  GameType.TRAIL_MAKING,
];

const noop = () => {};
const noopScreenNav = (_screen: Screen) => {};
const noopDifficulty = (_difficulty: GameDifficulty) => {};
const noopGameSelect = (_gameType: GameType) => {};

const MOCK_HISTORY: GameResult[] = [
  { gameType: GameType.STROOP, difficulty: GameDifficulty.EASY, score: 85, correctCount: 9, totalCount: 10, stars: 2, date: '2026-03-25T10:00:00Z' },
  { gameType: GameType.N_BACK, difficulty: GameDifficulty.HARD, score: 95, correctCount: 10, totalCount: 10, stars: 3, date: '2026-03-26T14:30:00Z' },
  { gameType: GameType.VISUAL_SEARCH, difficulty: GameDifficulty.EASY, score: 90, correctCount: 10, totalCount: 10, stars: 3, date: '2026-03-28T16:20:00Z' },
  { gameType: GameType.GO_NO_GO, difficulty: GameDifficulty.EASY, score: 75, correctCount: 8, totalCount: 10, stars: 2, date: '2026-04-01T14:00:00Z' },
];

const SAMPLE_RESULT: GameResult = {
  gameType: GameType.N_BACK,
  difficulty: GameDifficulty.HARD,
  score: 95,
  correctCount: 10,
  totalCount: 10,
  stars: 3,
  date: '2026-04-02T12:00:00Z',
};

interface UserFlowProps {
  onBack: () => void;
}

interface PreviewSize {
  width: number;
  height: number;
}

interface ScreenConfig {
  id: string;
  label: string;
  subtitle?: string;
  tag?: string;
  tagColor?: string;
  render: (size: PreviewSize) => React.ReactNode;
}

interface MiniScreenProps extends PreviewSize {
  render: (size: PreviewSize) => React.ReactNode;
  label: string;
  subtitle?: string;
  tag?: string;
  tagColor?: string;
}

const MiniScreen: React.FC<MiniScreenProps> = ({
  render,
  width,
  height,
  label,
  subtitle,
  tag,
  tagColor = '#8B5CF6',
}) => (
  <div className="flex flex-col items-center gap-2 flex-shrink-0">
    <div className="text-center">
      <div className="text-sm font-bold text-gray-800 whitespace-nowrap leading-tight">{label}</div>
      {subtitle && <div className="text-xs text-gray-500 whitespace-nowrap">{subtitle}</div>}
    </div>
    <div
      className="rounded-xl overflow-hidden shadow-lg border-2 border-gray-200 bg-white relative"
      style={{ width, height }}
    >
      {render({ width, height })}
    </div>
    {tag && (
      <div
        className="text-xs font-bold px-2 py-0.5 rounded-full text-white mt-1"
        style={{ backgroundColor: tagColor }}
      >
        {tag}
      </div>
    )}
  </div>
);

const FlowArrow: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex flex-col items-center justify-center px-2 flex-shrink-0 self-center">
    <ChevronRight size={28} className="text-gray-400" />
    {label && <div className="text-xs text-gray-400 mt-0.5 whitespace-nowrap">{label}</div>}
  </div>
);

const PreviewStage: React.FC<PreviewSize & {
  children: React.ReactNode;
  fitMode?: 'contain' | 'cover';
  verticalAlign?: 'top' | 'center';
}> = ({
  width,
  height,
  children,
  fitMode = 'contain',
  verticalAlign = 'top',
}) => {
  const fitScale = fitMode === 'cover'
    ? Math.max(width / PREVIEW_BASE_W, height / PREVIEW_BASE_H)
    : Math.min(width / PREVIEW_BASE_W, height / PREVIEW_BASE_H);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F5F7FA]">
      <div
        className="absolute left-1/2 pointer-events-none select-none"
        style={{
          width: PREVIEW_BASE_W,
          height: PREVIEW_BASE_H,
          top: verticalAlign === 'center' ? '50%' : 0,
          transform: verticalAlign === 'center'
            ? `translate(-50%, -50%) scale(${fitScale})`
            : `translateX(-50%) scale(${fitScale})`,
          transformOrigin: verticalAlign === 'center' ? 'center center' : 'top center',
        }}
      >
        {children}
      </div>
    </div>
  );
};

const PreviewAppCanvas: React.FC<{ screen: Screen; children: React.ReactNode }> = ({ screen, children }) => (
  <div
    className="bg-[#F5F7FA] overflow-hidden"
    style={{ width: PREVIEW_BASE_W, height: PREVIEW_BASE_H }}
  >
    <Header onNavigate={noopScreenNav} currentScreen={screen} onToggleMenu={noop} />
    <div style={{ height: PREVIEW_BASE_H - 64 }} className="overflow-hidden bg-[#F5F7FA]">
      {children}
    </div>
  </div>
);

const SidebarMenuPreview: React.FC = () => {
  const menuItems = [
    { label: '训练游戏', active: true },
    { label: '认知测试' },
    { label: '成就中心' },
    { label: '关于我们' },
    { label: '用户操作流程' },
    { label: '登录' },
    { label: '注册账号' },
  ];

  return (
    <div
      className="relative overflow-hidden bg-[#F5F7FA]"
      style={{ width: PREVIEW_BASE_W, height: PREVIEW_BASE_H }}
    >
      <Header onNavigate={noopScreenNav} currentScreen={Screen.GAME_SELECTION} onToggleMenu={noop} />
      <div className="absolute inset-x-0 top-16 bottom-0 overflow-hidden opacity-35">
        <GameSelection onSelectGame={noopGameSelect} />
      </div>
      <div className="absolute inset-x-0 top-16 bottom-0 bg-black/25" />
      <div className="absolute left-0 top-16 bottom-0 w-64 bg-[#333333] text-white shadow-2xl border-r border-black/20">
        <div className="h-14 bg-[#7B1FA2] flex items-center px-5 text-xl font-bold">菜单</div>
        <div className="py-2">
          {menuItems.map((item) => (
            <div
              key={item.label}
              className={`w-full px-6 py-4 text-left border-l-4 ${
                item.active
                  ? 'bg-[#444] border-[#7B1FA2] text-white font-bold'
                  : 'border-transparent text-gray-300'
              }`}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const UserFlow: React.FC<UserFlowProps> = ({ onBack }) => {
  const [previewGameIndex, setPreviewGameIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setPreviewGameIndex((prev) => (prev + 1) % FLOW_PREVIEW_GAMES.length), 3000);
    return () => window.clearInterval(timer);
  }, []);
  const selectedGame = GAMES.find((game) => game.id === FLOW_PREVIEW_GAMES[previewGameIndex]) || GAMES[0];
  const staticIntroGame = GAMES.find((game) => game.id === GameType.N_BACK) || GAMES[0];
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderAppPreview = (
    screen: Screen,
    content: React.ReactNode,
    size: PreviewSize,
    options?: { fitMode?: 'contain' | 'cover'; verticalAlign?: 'top' | 'center' }
  ) => (
    <PreviewStage {...size} fitMode={options?.fitMode} verticalAlign={options?.verticalAlign}>
      <PreviewAppCanvas screen={screen}>{content}</PreviewAppCanvas>
    </PreviewStage>
  );

  const renderPreviewGame = (mode: 'intro' | 'play') => {
    const playing = mode === 'play';
    const props = { onScoreUpdate: noop, onCorrect: noop, onWrong: noop };
    switch (selectedGame.id) {
      case GameType.STROOP:
        return <StroopGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} {...(playing ? { screenshotScenario: 'HARD_INCONGRUENT' as const } : {})} />;
      case GameType.TASK_SWITCH:
        return <TaskSwitchGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} onGameOver={noop} {...(playing ? { screenshotScenario: 'SINK_DIRTY' as const } : {})} />;
      case GameType.GO_NO_GO:
        return <GoNoGoGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} {...(playing ? { screenshotScenario: 'GREEN' as const } : {})} />;
      case GameType.VISUAL_SEARCH:
        return <VisualSearchGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} />;
      case GameType.CORSI_BLOCK:
        return <CorsiBlockGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} />;
      case GameType.MENTAL_ROTATION:
        return <MentalRotationGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} />;
      case GameType.TRAIL_MAKING:
        return <TrailMakingGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} {...(playing ? { screenshotScenario: 'HARD_SAMPLE' as const } : {})} />;
      default:
        return <NBackGame {...props} difficulty={playing ? GameDifficulty.HARD : GameDifficulty.EASY} {...(playing ? { screenshotScenario: 'HARD_EXAMPLE' as const } : {})} />;
    }
  };

  const renderGameSurface = (mode: 'intro' | 'play') => (
    <div className="relative w-full h-full overflow-hidden bg-[#F5F7FA]">
      <GameSceneBackground gameType={selectedGame.id} variant={selectedGame.id === GameType.CORSI_BLOCK ? 'game' : 'cover'} className="z-0" />
      <div className="absolute inset-0 z-10 bg-black/10" />
      <div className="absolute inset-0 z-20 flex flex-col pointer-events-none select-none">
        <div className="px-4 py-4 flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <div className={`backdrop-blur-sm px-4 py-2 rounded-2xl font-bold shadow-lg border-2 border-white/50 w-fit ${mode === 'play' ? 'bg-white/90 text-[#7B1FA2]' : 'bg-black/45 text-white'}`}>
              {mode === 'play' ? '45s' : `${selectedGame.title} · 操作预览`}
            </div>
            {mode === 'play' && <div className="text-white font-black text-2xl drop-shadow-md ml-1">80 分</div>}
          </div>
          {mode === 'play' && <div className="flex gap-3"><div className="w-12 h-12 rounded-full bg-yellow-400 border-2 border-white/30" /><div className="w-12 h-12 rounded-full bg-red-500 border-2 border-white/30" /></div>}
        </div>
        <div className={`flex-1 w-full relative ${mode === 'play' ? 'px-6 md:px-12' : 'px-10 md:px-16 pb-6'}`}>
          {renderPreviewGame(mode)}
        </div>
      </div>
    </div>
  );

  const renderGameIntroPreview = (size: PreviewSize) => renderAppPreview(
    Screen.GAME_INTRO,
    <GameIntro
      game={staticIntroGame}
      onStart={noopDifficulty}
      onBack={noop}
      initialMode="difficulty"
      embeddedHeight={PREVIEW_BASE_H - 64}
    />,
    size,
    { fitMode: 'cover', verticalAlign: 'center' }
  );

  const renderGamePlayPreview = (size: PreviewSize) => (
    <PreviewStage {...size} fitMode="cover" verticalAlign="center">
      <div className="relative overflow-hidden" style={{ width: PREVIEW_BASE_W, height: PREVIEW_BASE_H }}>
        {renderGameSurface('play')}
      </div>
    </PreviewStage>
  );

  const renderSidebarPreview = (size: PreviewSize) => (
    <PreviewStage {...size}>
      <SidebarMenuPreview />
    </PreviewStage>
  );

  const screenConfigs: ScreenConfig[] = [
    {
      id: 'dashboard',
      label: '首页',
      subtitle: 'Dashboard',
      tag: '主入口',
      tagColor: '#7C3AED',
      render: (size) => renderAppPreview(
        Screen.DASHBOARD,
        <Dashboard onStart={noop} embeddedHeight={PREVIEW_BASE_H - 64} />,
        size,
        { fitMode: 'cover', verticalAlign: 'top' }
      ),
    },
    {
      id: 'game-selection',
      label: '游戏陈列页',
      subtitle: 'GameSelection',
      tag: '主流程',
      tagColor: '#7C3AED',
      render: (size) => renderAppPreview(Screen.GAME_SELECTION, <GameSelection onSelectGame={noopGameSelect} />, size),
    },
    {
      id: 'game-intro',
      label: '游戏详情页',
      subtitle: 'GameIntro · 难度选择',
      tag: '主流程',
      tagColor: '#7C3AED',
      render: renderGameIntroPreview,
    },
    {
      id: 'game-play',
      label: '游戏中',
      subtitle: 'GameEngine · 动态任务执行',
      tag: '核心交互',
      tagColor: '#8B5CF6',
      render: renderGamePlayPreview,
    },
    {
      id: 'game-result',
      label: '结果页',
      subtitle: 'GameResult · 反馈激励',
      tag: '主流程',
      tagColor: '#7C3AED',
      render: (size) => (
        renderAppPreview(
          Screen.GAME_RESULT,
          <div style={{ paddingTop: 72 }}>
            <GameResultScreen result={SAMPLE_RESULT} onReplay={noop} onHome={noop} />
          </div>,
          size
        )
      ),
    },
    {
      id: 'sidebar-menu',
      label: '侧栏菜单',
      subtitle: 'Sidebar · 平行入口',
      tag: '平行入口',
      tagColor: '#A78BFA',
      render: renderSidebarPreview,
    },
    {
      id: 'achievements',
      label: '成就中心',
      subtitle: 'Achievements · 能力可视化',
      tag: '平行入口',
      tagColor: '#A78BFA',
      render: (size) => (
        renderAppPreview(
          Screen.ACHIEVEMENTS,
          <Achievements history={MOCK_HISTORY} onBack={noop} />,
          size
        )
      ),
    },
    {
      id: 'tests',
      label: '认知测试',
      subtitle: 'Tests · MMSE评估',
      tag: '平行入口',
      tagColor: '#A78BFA',
      render: (size) => renderAppPreview(Screen.TESTS, <Tests />, size),
    },
    {
      id: 'about',
      label: '关于我们',
      subtitle: 'About · 平台介绍',
      tag: '平行入口',
      tagColor: '#A78BFA',
      render: (size) => renderAppPreview(Screen.ABOUT, <About />, size),
    },
  ];

  const mainFlowScreens = screenConfigs.filter((screen) =>
    ['dashboard', 'game-selection', 'game-intro', 'game-play', 'game-result'].includes(screen.id)
  );
  const parallelScreens = screenConfigs.filter((screen) =>
    ['sidebar-menu', 'achievements', 'tests', 'about'].includes(screen.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-black text-gray-800">智慧生活大作战 · 用户操作流程</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="bg-[#7B1FA2] hover:bg-[#6A1B9A] text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors"
            >
              返回
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6 rounded-[24px] border border-[#E9D5FF] bg-gradient-to-r from-white via-[#FCFAFF] to-[#F5F3FF] px-5 py-4 shadow-[0_10px_24px_rgba(124,58,237,0.06)]">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2 rounded-full bg-[#F5F3FF] px-3 py-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#7C3AED' }}></div>
              <span className="text-xs font-medium text-[#5B21B6]">主流程节点</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[#F5F3FF] px-3 py-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#8B5CF6' }}></div>
              <span className="text-xs font-medium text-[#5B21B6]">核心交互节点</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[#F5F3FF] px-3 py-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#A78BFA' }}></div>
              <span className="text-xs font-medium text-[#5B21B6]">平行入口</span>
            </div>
          </div>
        </div>

        <section className="mb-6">
          <div className="rounded-[32px] border border-[#DDD6FE] bg-gradient-to-br from-[#F5F3FF] via-[#FAF5FF] to-[#EDE9FE] p-5 shadow-[0_16px_36px_rgba(76,29,149,0.10)]">
            <div className="flex items-center justify-center gap-3 mb-5">
              <button type="button" onClick={() => scrollToSection('main-flow-section')} className="rounded-full bg-[#EDE9FE] px-6 py-2 text-sm font-bold text-[#6D28D9] shadow-sm transition-all hover:bg-[#DDD6FE] hover:-translate-y-0.5">主流程</button>
              <button type="button" onClick={() => scrollToSection('core-interaction-anchor')} className="rounded-full bg-[#DDD6FE] px-6 py-2 text-sm font-black text-[#5B21B6] shadow-sm transition-all hover:bg-[#C4B5FD] hover:-translate-y-0.5">核心交互</button>
              <button type="button" onClick={() => scrollToSection('parallel-section')} className="rounded-full bg-[#E9D5FF] px-6 py-2 text-sm font-bold text-[#5B21B6] shadow-sm transition-all hover:bg-[#DDD6FE] hover:-translate-y-0.5">平行入口</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <button type="button" onClick={() => scrollToSection('main-flow-section')} className="group rounded-[28px] bg-[#7C3AED] p-4 text-white shadow-[0_14px_28px_rgba(124,58,237,0.22)] transition-transform duration-300 hover:-translate-y-1 text-left">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-[20px] bg-white/18 backdrop-blur-sm flex items-center justify-center">
                    <BookOpen size={28} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/90 text-[#7C3AED] flex items-center justify-center shadow-md">
                    <ChevronRight size={18} />
                  </div>
                </div>
                <div className="text-2xl font-black tracking-tight">主流程</div>
                <div className="mt-1 text-sm text-white/85">首页到结果页</div>
              </button>

              <button type="button" onClick={() => scrollToSection('core-interaction-anchor')} className="group rounded-[28px] bg-[#8B5CF6] p-4 text-white shadow-[0_14px_28px_rgba(139,92,246,0.22)] transition-transform duration-300 hover:-translate-y-1 text-left">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-[20px] bg-white/18 backdrop-blur-sm flex items-center justify-center">
                    <ShieldCheck size={28} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/90 text-[#8B5CF6] flex items-center justify-center shadow-md">
                    <ChevronRight size={18} />
                  </div>
                </div>
                <div className="text-2xl font-black tracking-tight">核心交互</div>
                <div className="mt-1 text-sm text-white/85">作答、反馈、回看</div>
              </button>

              <button type="button" onClick={() => scrollToSection('parallel-section')} className="group md:col-span-2 rounded-[28px] bg-[#F5F3FF] border border-[#DDD6FE] p-4 shadow-[0_12px_24px_rgba(124,58,237,0.08)] transition-transform duration-300 hover:-translate-y-1 text-left">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-[20px] bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center">
                    <Info size={28} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white text-[#8B5CF6] flex items-center justify-center shadow-sm">
                    <ChevronRight size={18} />
                  </div>
                </div>
                <div className="text-2xl font-black tracking-tight text-[#4C1D95]">平行入口</div>
                <div className="mt-1 text-sm text-[#6D28D9]/80">测试、成就、关于我们</div>
              </button>
            </div>
          </div>
        </section>

        <section id="main-flow-section" className="mb-8">
          <div className="rounded-[30px] border border-[#E9D5FF] bg-gradient-to-br from-white via-[#FCFAFF] to-[#F5F3FF] p-6 shadow-[0_14px_32px_rgba(124,58,237,0.08)]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-2xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                <BookOpen size={16} />
              </div>
              <div>
                <h2 className="text-base font-black text-gray-800">主操作路径</h2>
                <div className="text-xs text-[#8B5CF6]">进入训练的完整路径</div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] shadow-sm border border-[#EDE9FE] p-6">
            <div className="flex items-center justify-center gap-2 mb-6">
              {mainFlowScreens.slice(0, 3).map((screen, idx) => (
                <React.Fragment key={screen.id}>
                  <MiniScreen
                    label={screen.label}
                    subtitle={screen.subtitle}
                    tag={screen.tag}
                    tagColor={screen.tagColor}
                    width={FLOW_CARD_W}
                    height={FLOW_CARD_H}
                    render={screen.render}
                  />
                  {idx < 2 && <FlowArrow label={idx === 0 ? '开始训练' : '选择游戏'} />}
                </React.Fragment>
              ))}
            </div>

            <div id="core-interaction-anchor" className="flex items-center justify-center gap-4">
              <MiniScreen
                label={mainFlowScreens[3].label}
                subtitle={mainFlowScreens[3].subtitle}
                tag={mainFlowScreens[3].tag}
                tagColor={mainFlowScreens[3].tagColor}
                width={240}
                height={155}
                render={mainFlowScreens[3].render}
              />
              <FlowArrow label="进入作答" />
              <MiniScreen
                label={mainFlowScreens[4].label}
                subtitle={mainFlowScreens[4].subtitle}
                tag={mainFlowScreens[4].tag}
                tagColor={mainFlowScreens[4].tagColor}
                width={240}
                height={155}
                render={mainFlowScreens[4].render}
              />
              <div className="ml-4 flex flex-col items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                <div className="text-xs text-gray-400 whitespace-nowrap">重玩 / 返回</div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs text-gray-500 bg-[#F5F3FF] rounded-xl p-3 border border-[#E9D5FF]">
              <ShieldCheck size={14} className="text-[#8B5CF6] flex-shrink-0" />
              <span>首页、游戏陈列页、动态试玩教学、真实游戏界面和结果页依次构成一次完整训练闭环。</span>
              <span className="text-gray-400">|</span>
              <span className="text-[#7C3AED] font-medium">循环路径：陈列页 → 详情页 → 游戏中 → 结果页</span>
            </div>
          </div>
          </div>
        </section>

        <section id="parallel-section">
          <div className="rounded-[30px] border border-[#E9D5FF] bg-gradient-to-br from-white via-[#FCFAFF] to-[#F5F3FF] p-6 shadow-[0_14px_32px_rgba(124,58,237,0.08)]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-2xl bg-[#F3E8FF] text-[#8B5CF6] flex items-center justify-center">
                <BookOpen size={16} />
              </div>
              <div>
                <h2 className="text-base font-black text-gray-800">平行入口</h2>
                <div className="text-xs text-[#8B5CF6]">侧栏切换的功能入口</div>
              </div>
            </div>

          <div className="bg-white rounded-[24px] shadow-sm border border-[#EDE9FE] p-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 max-w-3xl mx-auto">
              {parallelScreens.map((screen) => (
                <MiniScreen
                  key={screen.id}
                  label={screen.label}
                  subtitle={screen.subtitle}
                  tag={screen.tag}
                  tagColor={screen.tagColor}
                  width={PARALLEL_CARD_W}
                  height={PARALLEL_CARD_H}
                  render={screen.render}
                />
              ))}
            </div>

            <div className="mt-4 text-xs text-gray-500 bg-[#F5F3FF] rounded-xl p-3 flex items-start gap-2 border border-[#E9D5FF]">
              <Info size={13} className="text-[#8B5CF6] flex-shrink-0 mt-0.5" />
              <span>第一张卡片展示侧栏菜单展开后的进入方式，后续卡片分别对应认知测试、成就中心和关于我们页面，保持与当前产品一致。</span>
            </div>
          </div>
          </div>
        </section>

      </div>


    </div>
  );
};

export default UserFlow;
