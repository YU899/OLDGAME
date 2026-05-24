import React from 'react';
import { X, Gamepad2, ClipboardList, BookOpen, Info, LogIn, UserPlus, Trophy, Map, SlidersHorizontal } from 'lucide-react';
import { Screen } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: Screen) => void;
  currentScreen: Screen;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, currentScreen }) => {
  const handleNav = (screen: Screen) => {
    onNavigate(screen);
    onClose();
  };

  // Determine if a menu item is active (simple mapping)
  const isActive = (target: Screen) => {
    // Group game related screens under GAME_SELECTION highlight
    if (target === Screen.GAME_SELECTION) {
      return [Screen.GAME_SELECTION, Screen.GAME_INTRO, Screen.GAME_PLAY, Screen.GAME_RESULT].includes(currentScreen);
    }
    return currentScreen === target;
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div 
        className={`fixed top-0 left-0 h-full w-64 bg-[#333333] text-white z-[70] shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Header */}
        <div className="h-16 bg-[#7B1FA2] flex items-center justify-between px-4">
          <span className="font-bold text-lg">菜单</span>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2">
           <MenuItem 
             icon={<Gamepad2 size={20} />} 
             label="训练游戏" 
             onClick={() => handleNav(Screen.GAME_SELECTION)} 
             active={isActive(Screen.GAME_SELECTION)} 
           />
           <MenuItem 
             icon={<ClipboardList size={20} />} 
             label="认知测试" 
             onClick={() => handleNav(Screen.TESTS)}
             active={isActive(Screen.TESTS)}
           />
           <MenuItem 
             icon={<Trophy size={20} />} 
             label="成就中心" 
             onClick={() => handleNav(Screen.ACHIEVEMENTS)}
             active={isActive(Screen.ACHIEVEMENTS)}
           />
           <MenuItem 
             icon={<Info size={20} />} 
             label="关于我们" 
             onClick={() => handleNav(Screen.ABOUT)}
             active={isActive(Screen.ABOUT)}
           />

           <div className="border-t border-gray-700 my-2 mx-4"></div>

           <MenuItem 
            icon={<Map size={20} />} 
            label="用户操作流程" 
            onClick={() => handleNav(Screen.USER_FLOW)}
            active={isActive(Screen.USER_FLOW)}
          />
          <MenuItem 
            icon={<SlidersHorizontal size={20} />} 
            label="系统设置" 
            onClick={() => handleNav(Screen.SETTINGS)}
            active={isActive(Screen.SETTINGS)}
          />
          
          <MenuItem 
            icon={<LogIn size={20} />} 
             label="登录" 
             onClick={() => handleNav(Screen.LOGIN)}
             active={isActive(Screen.LOGIN)}
           />
           <MenuItem 
            icon={<UserPlus size={20} />} 
            label="注册账号" 
            onClick={() => handleNav(Screen.REGISTER)}
            active={isActive(Screen.REGISTER)}
          />
        </div>

        {/* Footer */}
        <div className="p-4 text-xs text-gray-500 text-center border-t border-gray-800">
          v1.0.0 智慧生活大作战
        </div>
      </div>
    </>
  );
};

const MenuItem: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void; active?: boolean }> = ({ icon, label, onClick, active }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 hover:bg-[#444] transition-colors text-left ${active ? 'bg-[#444] border-l-4 border-[#7B1FA2] text-white' : 'border-l-4 border-transparent text-gray-400'}`}
  >
    <span className={`${active ? 'text-[#7B1FA2]' : 'text-gray-400'}`}>{icon}</span>
    <span className={`font-medium tracking-wide ${active ? 'font-bold' : ''}`}>{label}</span>
  </button>
);

export default Sidebar;