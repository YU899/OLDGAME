import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Dashboard from './Dashboard';
import GameSelection from './GameSelection';
import GameIntro from './GameIntro';
import GameEngine from './GameEngine';
import GameResultScreen from './GameResult';
import Settings from './Settings';
import Achievements from './Achievements';
import Tests from './Tests';
import About from './About';
import { GAMES } from '../constants';
import { GameDifficulty, GameResult, GameType, Screen, UserSettings } from '../types';

export type UserFlowShotScene =
  | 'dashboard'
  | 'game-selection'
  | 'game-intro'
  | 'game-play'
  | 'game-result'
  | 'achievements'
  | 'tests'
  | 'settings'
  | 'about';

interface UserFlowSnapshotProps {
  scene: string;
  history: GameResult[];
  settings: UserSettings;
}

const noop = () => {};

const mockResult: GameResult = {
  gameType: GameType.N_BACK,
  difficulty: GameDifficulty.HARD,
  score: 95,
  correctCount: 10,
  totalCount: 10,
  stars: 3,
  date: '2026-05-09T09:00:00Z',
};

const AppShell: React.FC<{ currentScreen: Screen; children: React.ReactNode }> = ({ currentScreen, children }) => (
  <div className="w-screen h-screen overflow-hidden bg-[#F5F7FA] font-sans text-gray-800">
    <Sidebar
      isOpen={false}
      onClose={noop}
      onNavigate={noop as (screen: Screen) => void}
      currentScreen={currentScreen}
    />
    <Header
      onNavigate={noop as (screen: Screen) => void}
      currentScreen={currentScreen}
      onToggleMenu={noop}
    />
    <main>{children}</main>
  </div>
);

const UserFlowSnapshot: React.FC<UserFlowSnapshotProps> = ({ scene, history, settings }) => {
  const game = GAMES.find((item) => item.id === GameType.N_BACK) || GAMES[0];

  switch (scene as UserFlowShotScene) {
    case 'dashboard':
      return (
        <AppShell currentScreen={Screen.DASHBOARD}>
          <Dashboard onStart={noop} />
        </AppShell>
      );
    case 'game-selection':
      return (
        <AppShell currentScreen={Screen.GAME_SELECTION}>
          <GameSelection onSelectGame={noop as (game: GameType) => void} />
        </AppShell>
      );
    case 'game-intro':
      return (
        <AppShell currentScreen={Screen.GAME_INTRO}>
          <GameIntro game={game} onStart={noop as (difficulty: GameDifficulty) => void} onBack={noop} initialMode="difficulty" />
        </AppShell>
      );
    case 'game-play':
      return (
        <GameEngine
          gameType={GameType.N_BACK}
          difficulty={GameDifficulty.HARD}
          onFinish={noop as (score: number, correctCount: number, total: number) => void}
          onExit={noop}
        />
      );
    case 'game-result':
      return (
        <AppShell currentScreen={Screen.GAME_RESULT}>
          <GameResultScreen result={mockResult} onReplay={noop} onHome={noop} />
        </AppShell>
      );
    case 'achievements':
      return (
        <AppShell currentScreen={Screen.ACHIEVEMENTS}>
          <Achievements history={history} onBack={noop} />
        </AppShell>
      );
    case 'tests':
      return (
        <AppShell currentScreen={Screen.TESTS}>
          <Tests />
        </AppShell>
      );
    case 'settings':
      return (
        <AppShell currentScreen={Screen.SETTINGS}>
          <Settings settings={settings} onUpdateSettings={noop as (newSettings: UserSettings) => void} onBack={noop} />
        </AppShell>
      );
    case 'about':
      return (
        <AppShell currentScreen={Screen.ABOUT}>
          <About />
        </AppShell>
      );
    default:
      return (
        <div className="w-screen h-screen bg-[#F5F7FA] flex items-center justify-center text-gray-500 text-2xl font-bold">
          未知截图场景
        </div>
      );
  }
};

export default UserFlowSnapshot;
