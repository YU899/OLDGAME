

import { GameType, GameConfig } from './types';

export const GAMES: GameConfig[] = [
  // Existing Games
  {
    id: GameType.STROOP,
    title: "颜色判断",
    subtitle: "Color Match",
    description: "基于 Stroop 范式，提升您的抗干扰专注力",
    category: 'Concentration',
    categoryName: "专注力",
    icon: "🎨",
    color: "text-green-600",
    borderColor: "#7CB342",
    tutorialSteps: [
      { text: "欢迎来到菜市场！屏幕中央会出现一个字的'颜色'和'含义'不一样的商品。" },
      { text: "请忽略文字的意思（比如写着'白菜'），只看文字的颜色（比如是红色的）。" },
      { text: "如果文字是红色的，就点击下方的'红色'按钮。尽可能快地做出反应！" }
    ]
  },
  {
    id: GameType.N_BACK,
    title: "记忆麻将",
    subtitle: "Mahjong Memory",
    description: "基于 N-Back 范式，提升您的短期工作记忆",
    category: 'Memory',
    categoryName: "记忆力",
    icon: "🀄",
    color: "text-orange-500",
    borderColor: "#FB8C00",
    tutorialSteps: [
      { text: "麻将牌会一张接一张地出现在桌面上。" },
      { text: "您需要记住刚刚展示过的那张牌。" },
      { text: "如果当前这张牌和上一张牌一模一样，请点击'相同'，否则点击'不同'。" }
    ]
  },
  {
    id: GameType.TASK_SWITCH,
    title: "洗碗切换",
    subtitle: "Dish Washing",
    description: "基于任务切换范式，练习在不同规则间灵活转换",
    category: 'Logic',
    categoryName: "逻辑力",
    icon: "🍽️",
    color: "text-red-600",
    borderColor: "#D32F2F",
    tutorialSteps: [
      { text: "欢迎来到厨房。您需要判断碗的状态。" },
      { text: "如果碗是脏的，点击【洗】；如果碗是干净的，点击【放】。" },
      { text: "注意！如果突然漏水了，请立即点击【关水】按钮，不管碗的状态！" }
    ]
  },

  // --- NEW GAMES ---

  {
    id: GameType.GO_NO_GO,
    title: "信号指挥官",
    subtitle: "Signal Control",
    description: "基于 Go/No-Go 范式，训练冲动抑制能力",
    category: 'Concentration',
    categoryName: "专注力",
    icon: "🚦",
    color: "text-blue-500",
    borderColor: "#29B6F6",
    tutorialSteps: [
      { text: "您现在是交通指挥官。屏幕上会出现不同的信号灯。" },
      { text: "当出现'绿灯'时，请快速点击屏幕。" },
      { text: "当出现'红灯'时，请千万忍住，不要点击！这很难，要集中注意力。" }
    ]
  },
  {
    id: GameType.VISUAL_SEARCH,
    title: "货架找物",
    subtitle: "Shelf Search",
    description: "基于视觉搜索范式，提升扫视与搜索能力",
    category: 'Perception',
    categoryName: "感知力",
    icon: "🔍",
    color: "text-yellow-600",
    borderColor: "#FDD835",
    tutorialSteps: [
      { text: "货架上摆满了各种各样的商品。" },
      { text: "屏幕上方会提示您需要寻找的目标（例如：苹果）。" },
      { text: "请在货架上快速找到它并点击。注意，有些商品长得很像哦！" }
    ]
  },

  // --- NEW GAMES ---

  {
    id: GameType.CORSI_BLOCK,
    title: "窗花记忆",
    subtitle: "Window Pattern",
    description: "基于 Corsi 积木范式，训练视觉空间记忆",
    category: 'Memory',
    categoryName: "记忆力",
    icon: "🪟",
    color: "text-purple-500",
    borderColor: "#AB47BC",
    tutorialSteps: [
      { text: "这是一栋楼房的窗户。夜晚时，窗户会按顺序亮起灯光。" },
      { text: "请仔细观察并记住灯光亮起的顺序。" },
      { text: "演示结束后，请凭借记忆，按同样的顺序点击窗户。" }
    ]
  },
  {
    id: GameType.MENTAL_ROTATION,
    title: "整理收纳",
    subtitle: "Storage Master",
    description: "基于心理旋转范式，在收纳中锻炼空间想象力",
    category: 'Logic',
    categoryName: "逻辑力",
    icon: "🧳",
    color: "text-teal-500",
    borderColor: "#26A69A",
    tutorialSteps: [
      { text: "屏幕左侧有一个标准的收纳位（空位）。" },
      { text: "右侧会出现几个旋转角度不同的物件（如箱子、行李箱）。" },
      { text: "请判断右侧哪个物件旋转后能刚好放入左侧的收纳位中。" }
    ]
  },
  {
    id: GameType.TRAIL_MAKING,
    title: "数字连线",
    subtitle: "Number Trail",
    description: "基于连线测试范式，训练大脑处理速度",
    category: 'Speed',
    categoryName: "反应速度",
    icon: "🔢",
    color: "text-pink-500",
    borderColor: "#EC407A",
    tutorialSteps: [
      { text: "屏幕上散落着许多数字圆圈（1, 2, 3...）。" },
      { text: "请按照从小到大的顺序，依次点击它们。" },
      { text: "随着难度增加，可能会出现数字和字母交替的情况（1-A-2-B...）。" }
    ]
  },
];

// Stroop Data
export const STROOP_COLORS = [
  { name: '红', value: '#E53935' }, // Red
  { name: '黄', value: '#FBC02D' }, // Yellow
  { name: '蓝', value: '#1E88E5' }, // Blue
  { name: '绿', value: '#43A047' }, // Green
  { name: '橙', value: '#FB8C00' }, // Orange
  { name: '紫', value: '#8E24AA' }, // Purple
];

export const STROOP_WORDS = ['白菜', '青椒', '玉米', '茄子', '土豆', '黄瓜', '红色', '黄色', '蓝色', '绿色'];

// N-Back Data
export const MAHJONG_TILES = ['🀄', '🀈', '⬜', '🀅', '🀐'];
