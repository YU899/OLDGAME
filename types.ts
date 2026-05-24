
export enum Screen {
  DASHBOARD = 'DASHBOARD',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  GAME_SELECTION = 'GAME_SELECTION',
  GAME_INTRO = 'GAME_INTRO',
  GAME_PLAY = 'GAME_PLAY',
  GAME_RESULT = 'GAME_RESULT',
  SETTINGS = 'SETTINGS',
  ACHIEVEMENTS = 'ACHIEVEMENTS',
  TESTS = 'TESTS',
  ABOUT = 'ABOUT',
  USER_FLOW = 'USER_FLOW',
}

export enum GameType {
  STROOP = 'STROOP', // 买菜辨色 (Stroop)
  N_BACK = 'N_BACK', // 记忆麻将 (N-Back)
  TASK_SWITCH = 'TASK_SWITCH', // 火候大师 (Task Switching)
  GO_NO_GO = 'GO_NO_GO', // 信号指挥官 (Inhibition)
  VISUAL_SEARCH = 'VISUAL_SEARCH', // 超市寻宝 (Visual Search)
  MENTAL_ROTATION = 'MENTAL_ROTATION', // 整理收纳 (Spatial)
  CORSI_BLOCK = 'CORSI_BLOCK', // 窗花记忆 (Visuospatial Memory)
  TRAIL_MAKING = 'TRAIL_MAKING', // 连线达人 (Executive Function)
}

export enum GameDifficulty {
  EASY = 'EASY',
  HARD = 'HARD',
}

export type GameCategory = 'Perception' | 'Speed' | 'Concentration' | 'Logic' | 'Memory';

export interface TutorialStep {
  text: string;
  highlight?: 'center' | 'top' | 'bottom'; // Which area to focus on (conceptual)
}

export interface GameConfig {
  id: GameType;
  title: string;
  subtitle: string; // English title or short desc
  description: string;
  category: GameCategory; 
  categoryName: string;   
  icon: string; 
  color: string; 
  borderColor: string; 
  // We remove 'backgroundImage' string and will use a dynamic component based on ID
  tutorialSteps: TutorialStep[];
}

export interface GameResult {
  gameType: GameType;
  difficulty: GameDifficulty;
  score: number;
  correctCount: number;
  totalCount: number;
  stars: 1 | 2 | 3;
  date: string;
}

export interface UserSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  largeText: boolean;
}
