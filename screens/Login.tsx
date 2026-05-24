import React, { useEffect, useState } from 'react';
import Button from '../components/Button';
import { Screen } from '../types';
import { Brain, User, Lock, Phone, ArrowRight, ShieldCheck, AlertCircle, ArrowLeft } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
  onNavigate: (screen: Screen) => void;
  initialMode?: 'login' | 'register';
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onNavigate, initialMode = 'login' }) => {
  const [isRegistering, setIsRegistering] = useState(initialMode === 'register');

  // Form State
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsRegistering(initialMode === 'register');
    setError(null);
    setPhone('');
    setPassword('');
    setConfirmPassword('');
  }, [initialMode]);

  const handleSubmit = () => {
    setError(null);
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // 1. Basic Validation
      if (!phone || !password) {
        setError("请输入手机号和密码");
        setIsLoading(false);
        return;
      }

      if (phone.length !== 11) {
        setError("请输入有效的11位手机号码");
        setIsLoading(false);
        return;
      }

      if (isRegistering) {
        if (password !== confirmPassword) {
          setError("两次输入的密码不一致");
          setIsLoading(false);
          return;
        }
        if (password.length < 6) {
          setError("密码长度至少需要6位");
          setIsLoading(false);
          return;
        }
        // Simulate Register Success
        alert("注册成功！欢迎加入智慧生活大作战。");
        onLoginSuccess();
      } else {
        // Simulate Login
        if (password.length < 6) {
          setError("账号或密码错误"); // Fake security generic message
          setIsLoading(false);
          return;
        }
        onLoginSuccess();
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-[#F5F7FA] px-4 py-12 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-fade-in-up">

        {/* Header Section */}
        <div className={`relative py-10 px-8 text-center text-white transition-colors duration-500 ${isRegistering ? 'bg-[#F57C00]' : 'bg-[#7B1FA2]'}`}>
          <button 
            onClick={() => onNavigate(Screen.DASHBOARD)}
            className="absolute top-4 left-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border-2 border-white/30">
            <Brain size={40} strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-bold mb-1 tracking-wide">{isRegistering ? '创建新账号' : '欢迎回来'}</h2>
          <p className="text-white/80 text-sm">{isRegistering ? '加入智慧生活，开启脑力之旅' : '登录您的智慧生活账号'}</p>
        </div>

        {/* Form Section */}
        <div className="p-8 md:p-10 space-y-6">

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-xl flex items-center gap-2 text-sm font-bold animate-shake">
              <AlertCircle size={18} /> {error}
            </div>
          )}

          {/* Phone Input */}
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">手机号</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#7B1FA2] transition-colors">
                <Phone size={20} />
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#7B1FA2] focus:ring-4 focus:ring-purple-100 outline-none transition-all font-bold text-gray-700"
                placeholder="请输入手机号"
              />
            </div>
          </div>

          {/* Verify Code (Register Only - Mock UI) */}
          {isRegistering && (
            <div className="animate-fade-in-up">
              <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">验证码</label>
              <div className="flex gap-3">
                <div className="relative group flex-1">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <ShieldCheck size={20} />
                  </div>
                  <input
                    type="text"
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#F57C00] outline-none transition-all font-bold text-gray-700"
                    placeholder="6位数字"
                  />
                </div>
                <button className="bg-orange-100 text-[#E65100] font-bold px-4 rounded-xl hover:bg-orange-200 transition-colors text-sm whitespace-nowrap">
                  获取验证码
                </button>
              </div>
            </div>
          )}

          {/* Password Input */}
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">密码</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#7B1FA2] transition-colors">
                <Lock size={20} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white outline-none transition-all font-bold text-gray-700 ${isRegistering ? 'focus:border-[#F57C00] focus:ring-orange-100' : 'focus:border-[#7B1FA2] focus:ring-purple-100'}`}
                placeholder="请输入密码"
              />
            </div>
          </div>

          {/* Confirm Password (Register Only) */}
          {isRegistering && (
            <div className="animate-fade-in-up">
              <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">确认密码</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#F57C00] outline-none transition-all font-bold text-gray-700"
                  placeholder="请再次输入密码"
                />
              </div>
            </div>
          )}

          <Button
            fullWidth
            size="lg"
            onClick={handleSubmit}
            disabled={isLoading}
            className={`mt-4 py-4 rounded-xl text-lg shadow-lg flex justify-center items-center ${isRegistering ? 'bg-[#F57C00] hover:bg-[#E65100] border-[#E65100]' : 'bg-[#7B1FA2] hover:bg-[#6A1B9A] border-[#4A148C]'}`}
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              isRegistering ? '立即注册' : '立即登录'
            )}
          </Button>

          <div className="flex justify-between items-center text-sm pt-4 border-t border-gray-100 mt-6">
            {!isRegistering && <button className="text-gray-400 hover:text-gray-600 font-medium">忘记密码?</button>}
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError(null);
                setPhone('');
                setPassword('');
                setConfirmPassword('');
              }}
              className={`flex items-center gap-1 font-bold hover:underline ml-auto ${isRegistering ? 'text-[#F57C00]' : 'text-[#7B1FA2]'}`}
            >
              {isRegistering ? '已有账号？去登录' : '没有账号？去注册'} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;