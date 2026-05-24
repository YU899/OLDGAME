
import React from 'react';
import { Menu, ChevronDown, Brain } from 'lucide-react';
import { Screen } from '../types';

interface HeaderProps {
  onNavigate: (screen: Screen) => void;
  currentScreen: Screen;
  onToggleMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentScreen, onToggleMenu }) => {
  return (
    <header className="sticky top-0 z-[120] isolate h-14 md:h-16 w-full bg-[#7B1FA2] text-white shadow-md font-sans">
      <div className="relative w-full px-4 md:px-6 h-full flex justify-between items-center">
        
        {/* Left: Menu Trigger */}
        <button 
          onClick={onToggleMenu}
          className="flex items-center gap-2 cursor-pointer opacity-90 hover:opacity-100 transition-opacity hover:bg-white/10 p-2 rounded-lg"
        >
          <Menu size={28} strokeWidth={2} />
          <span className="font-bold text-xl hidden md:block tracking-wide">菜单</span>
        </button>

        {/* Center: Logo - Unified font size and weight */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <button
            type="button"
            className="relative flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => onNavigate(Screen.DASHBOARD)}
          >
            <div className="absolute right-full mr-2 text-white">
              <Brain size={28} strokeWidth={2.5} />
            </div>
            <h1 className="text-xl md:text-2xl tracking-tight font-bold whitespace-nowrap">
              <span>智慧生活大作战</span>
            </h1>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          
          <div className="hidden md:flex items-center gap-1 cursor-pointer hover:bg-purple-800 px-2 py-1.5 rounded transition-colors">
            <span className="text-sm font-medium tracking-wide">简体中文</span>
            <ChevronDown size={14} />
          </div>

          {currentScreen !== Screen.LOGIN && (
             <button 
               onClick={() => onNavigate(Screen.LOGIN)}
               className="bg-white text-[#7B1FA2] hover:bg-gray-100 text-sm md:text-base font-bold px-5 py-1.5 rounded-md shadow-sm transition-all"
             >
               登录
             </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
