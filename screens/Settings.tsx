import React from 'react';
import { UserSettings } from '../types';
import Button from '../components/Button';
import { Volume2, Type, Music } from 'lucide-react';

interface SettingsProps {
  settings: UserSettings;
  onUpdateSettings: (newSettings: UserSettings) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdateSettings, onBack }) => {
  const toggleSetting = (key: keyof UserSettings) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key]
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">系统设置</h2>
      
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">
        
        {/* Sound */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
               <Volume2 size={32} />
            </div>
            <div>
               <h3 className="text-xl font-bold text-gray-800">游戏音效</h3>
               <p className="text-gray-500">点击按钮和互动时的声音</p>
            </div>
          </div>
          <Toggle checked={settings.soundEnabled} onChange={() => toggleSetting('soundEnabled')} />
        </div>

        {/* Music */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-full text-purple-600">
               <Music size={32} />
            </div>
            <div>
               <h3 className="text-xl font-bold text-gray-800">背景音乐</h3>
               <p className="text-gray-500">游戏中的轻松背景乐</p>
            </div>
          </div>
          <Toggle checked={settings.musicEnabled} onChange={() => toggleSetting('musicEnabled')} />
        </div>

        {/* Font Size (Simulated for this demo, usually affects root font size) */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-full text-orange-600">
               <Type size={32} />
            </div>
            <div>
               <h3 className="text-xl font-bold text-gray-800">超大字体模式</h3>
               <p className="text-gray-500">增大所有文字显示，更易阅读</p>
            </div>
          </div>
          <Toggle checked={settings.largeText} onChange={() => toggleSetting('largeText')} />
        </div>

      </div>

      <Button onClick={onBack} fullWidth variant="outline" size="lg">
        返回
      </Button>
    </div>
  );
};

const Toggle: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => {
   return (
      <button 
        onClick={onChange}
        className={`w-20 h-10 rounded-full p-1 transition-colors duration-300 relative ${checked ? 'bg-green-500' : 'bg-gray-300'}`}
      >
         <div className={`bg-white w-8 h-8 rounded-full shadow-md transform transition-transform duration-300 ${checked ? 'translate-x-10' : 'translate-x-0'}`}></div>
      </button>
   );
};

export default Settings;