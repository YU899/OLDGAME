import React, { useState } from 'react';
import { ClipboardList, Brain, Clock, Activity, ArrowRight, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import Button from '../components/Button';

// CSS Pattern Components for Test Headers
const PatternBlue = () => (
  <div className="absolute inset-0 bg-[#42A5F5] overflow-hidden">
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
    <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/20 rounded-full"></div>
    <div className="absolute bottom-[-10px] left-10 w-24 h-24 bg-white/10 rounded-full"></div>
  </div>
);

const PatternGreen = () => (
  <div className="absolute inset-0 bg-[#66BB6A] overflow-hidden">
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 2px, transparent 2px, transparent 10px)' }}></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-[20px] border-white/10 rounded-full"></div>
  </div>
);

const PatternOrange = () => (
  <div className="absolute inset-0 bg-[#FFA726] overflow-hidden">
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
    <div className="absolute top-10 right-10 w-16 h-16 bg-white/20 transform rotate-45"></div>
    <div className="absolute bottom-10 left-10 w-12 h-12 bg-white/20 transform rotate-12"></div>
  </div>
);

const TESTS = [
  {
    id: 1,
    title: "简易认知评估",
    subtitle: "MMSE 筛查",
    description: "这是国际通用的认知功能筛查量表，大约需要10分钟完成。",
    pattern: PatternBlue,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    icon: <ClipboardList size={32} />
  },
  {
    id: 2,
    title: "注意力深度测试",
    subtitle: "专注力评估",
    description: "评估您在干扰环境下的专注能力和持续注意力。",
    pattern: PatternGreen,
    color: "text-green-500",
    bgColor: "bg-green-50",
    icon: <Brain size={32} />
  },
  {
    id: 3,
    title: "反应速度测试",
    subtitle: "神经灵敏度",
    description: "毫秒级的反应速度测试，了解您的神经传导效率。",
    pattern: PatternOrange,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    icon: <Clock size={32} />
  }
];

// MMSE Questions Mock
const MMSE_QUESTIONS = [
  {
    id: 1,
    question: "今年是哪一年？",
    options: ["2023", "2024", "2025", "2026"],
    correct: "2025" // Assuming context
  },
  {
    id: 2,
    question: "现在是什么季节？",
    options: ["春季", "夏季", "秋季", "冬季"],
    correct: "冬季" // Assuming context
  },
  {
    id: 3,
    question: "100 减去 7 是多少？",
    options: ["91", "92", "93", "94"],
    correct: "93"
  },
  {
    id: 4,
    question: "再减去 7 呢？",
    options: ["84", "85", "86", "87"],
    correct: "86"
  },
  {
    id: 5,
    question: "请记住这三个词：皮球、国旗、树木。请选出刚才提到的植物。",
    options: ["皮球", "国旗", "树木", "花朵"],
    correct: "树木"
  }
];

const Tests: React.FC = () => {
  const [activeTestId, setActiveTestId] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleStartTest = (id: number) => {
    if (id === 1) {
      setActiveTestId(id);
      setCurrentQuestionIndex(0);
      setScore(0);
      setIsFinished(false);
    } else {
      alert("该测试模块正在升级中，请先体验MMSE筛查。");
    }
  };

  const handleAnswer = (option: string) => {
    const currentQ = MMSE_QUESTIONS[currentQuestionIndex];
    if (option === currentQ.correct) {
      setScore(prev => prev + 1);
    }

    if (currentQuestionIndex < MMSE_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetTest = () => {
    setActiveTestId(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsFinished(false);
  };

  // Render Test Interface
  if (activeTestId === 1) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 font-sans min-h-[60vh] flex flex-col justify-center">
        {!isFinished ? (
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-blue-100">
            <div className="flex justify-between items-center mb-8">
              <span className="text-gray-400 font-bold">问题 {currentQuestionIndex + 1} / {MMSE_QUESTIONS.length}</span>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-bold">MMSE</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10 leading-relaxed">
              {MMSE_QUESTIONS[currentQuestionIndex].question}
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {MMSE_QUESTIONS[currentQuestionIndex].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(opt)}
                  className="w-full text-left p-5 rounded-xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-lg font-medium text-gray-700 active:scale-[0.98]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center border border-green-100 animate-fade-in-up">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
              <CheckCircle size={60} />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">测试完成</h2>
            <p className="text-gray-500 mb-8">您的认知健康状况评估报告</p>

            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <div className="text-sm text-gray-400 uppercase font-bold mb-2">您的得分</div>
              <div className="text-5xl font-black text-[#7B1FA2] mb-2">{score} <span className="text-2xl text-gray-400">/ {MMSE_QUESTIONS.length}</span></div>
              <p className="text-gray-600">
                {score === MMSE_QUESTIONS.length ? "太棒了！您的认知功能非常健康。" : score > 3 ? "表现不错，继续保持脑力训练！" : "建议您多进行一些脑力锻炼哦。"}
              </p>
            </div>

            <Button onClick={resetTest} fullWidth size="lg" className="rounded-xl">
              返回测试列表
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Render List Interface (Default)
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 pb-24 font-sans">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#5D4037] mb-4">认知能力评估</h2>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          定期进行专业测试，有助于及早发现认知变化。所有测试均参照专业量表改编，仅供自测参考。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TESTS.map((test) => (
          <div
            key={test.id}
            className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100"
          >
            {/* Header with CSS Pattern */}
            <div className="h-40 relative overflow-hidden">
              <test.pattern />

              {/* Floating Icon Badge */}
              <div className={`absolute -bottom-6 left-6 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center ${test.color} z-10`}>
                {test.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 pt-10 flex-1 flex flex-col">
              <div className="mb-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-[#7B1FA2] transition-colors">{test.title}</h3>
                </div>
                <span className={`inline-block mt-2 px-3 py-1 ${test.bgColor} ${test.color} text-xs font-bold rounded-lg uppercase tracking-wide`}>
                  {test.subtitle}
                </span>
              </div>
              <p className="text-gray-500 mb-8 flex-1 leading-relaxed text-sm md:text-base">
                {test.description}
              </p>

              <Button
                onClick={() => handleStartTest(test.id)}
                variant="outline"
                fullWidth
                className="border-[#7B1FA2] text-[#7B1FA2] hover:bg-purple-50 rounded-xl group-hover:bg-[#7B1FA2] group-hover:text-white transition-all"
              >
                <div className="flex items-center justify-center gap-2">
                  开始测试 <ArrowRight size={18} />
                </div>
              </Button>
            </div>
          </div>
        ))}

        {/* Placeholder for "Coming Soon" */}
        <div className="bg-gray-50 rounded-3xl flex flex-col items-center justify-center p-8 border-4 border-dashed border-gray-200 min-h-[400px] text-center">
          <div className="bg-gray-200 p-4 rounded-full text-gray-400 mb-4">
            <Activity size={40} />
          </div>
          <span className="text-gray-400 font-bold text-lg mb-2">更多专业测试开发中</span>
          <p className="text-gray-400 text-sm">敬请期待...</p>
        </div>
      </div>
    </div>
  );
};

export default Tests;