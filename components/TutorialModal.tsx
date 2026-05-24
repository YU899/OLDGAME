import React from 'react';
import { ArrowRight, Hand } from 'lucide-react';

interface TutorialModalProps {
  message: React.ReactNode;
  onConfirm: () => void;
  onSkip?: () => void;
  skipText?: string;
}

/**
 * TutorialModal (Visual Update)
 * 
 * Style: Immersive Overlay (No Box)
 * - Removed the white card container.
 * - Uses heavy text-shadow/drop-shadow for readability against any background.
 * - Uses a prominent "Glowing Arrow" style button for confirmation.
 */
const TutorialModal: React.FC<TutorialModalProps> = ({ message, onConfirm, onSkip, skipText }) => {
  return (
    // Fixed full-screen overlay to ensure user focus and solve "unresponsive" issues
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/40 backdrop-blur-sm animate-fade-in">

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col items-center justify-center shadow-2xl max-w-xl w-full border-4 border-orange-100 relative overflow-hidden">
        
        {/* Decorative background element */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-orange-50 rounded-full opacity-50"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-50 rounded-full opacity-50"></div>

        {/* Decorative Pointer/Icon */}
        <div className="mb-6 text-orange-500 animate-bounce-short drop-shadow-md relative z-10">
          <Hand size={72} fill="currentColor" strokeWidth={1.2} className="transform rotate-12" />
        </div>

        {/* Message Text */}
        <div className="text-2xl md:text-3xl font-black text-gray-800 text-center mb-10 leading-relaxed tracking-tight relative z-10">
          {message}
        </div>

        {/* Button Container */}
        <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
          {/* Confirmation Button */}
          <button
            onClick={onConfirm}
            className="group relative flex items-center justify-center gap-4 bg-[#FF9800] hover:bg-[#F57C00] text-white text-2xl font-black py-5 px-12 rounded-2xl shadow-[0_8px_0_#E65100] active:shadow-none active:translate-y-[8px] border-2 border-white transition-all transform hover:scale-105"
          >
            <span>好的，明白了</span>
            <div className="bg-white text-[#E65100] rounded-full p-1 group-hover:translate-x-1 transition-transform">
              <ArrowRight size={24} strokeWidth={4} />
            </div>
          </button>

          {/* Skip Button - Only shown when onSkip is provided */}
          {onSkip && (
            <button
              onClick={onSkip}
              className="text-gray-500 hover:text-gray-700 text-lg font-medium py-3 px-6 transition-colors underline-offset-2 hover:underline"
            >
              {skipText || '跳过'}
            </button>
          )}
        </div>
      </div>

    </div>
  );
};

export default TutorialModal;