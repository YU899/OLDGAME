import React from 'react';
import { Mail, Phone, MapPin, Heart, Shield, Smile, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="w-full font-sans">
      
      {/* Hero Section - Geometric Pattern */}
      <div className="bg-[#7B1FA2] text-white py-24 px-4 text-center relative overflow-hidden">
         <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle, #fff 4px, transparent 4px)', backgroundSize: '40px 40px'}}></div>
         <div className="absolute top-10 left-10 w-20 h-20 border-4 border-white/20 rounded-full animate-float"></div>
         <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full animate-float-delayed"></div>
         
         <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-8">我们的使命</h1>
            <p className="text-xl md:text-3xl font-light leading-relaxed opacity-90">
               通过科技与关爱 让每一位长辈都拥有<br />
               健康 清晰 充满活力的大脑
            </p>
         </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
           <div>
              <div className="inline-block px-3 py-1 bg-purple-100 text-[#7B1FA2] rounded-lg font-bold text-sm mb-4">关于我们</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">为什么建立这个平台？</h2>
              <div className="prose prose-lg text-gray-600 space-y-6 leading-relaxed">
                 <p>
                    随着年龄的增长，许多长辈面临着认知能力下降的困扰。这不仅影响生活质量，更让家人担心。
                 </p>
                 <p>
                    我们是一群由脑科学研究者、老年护理专家和游戏设计师组成的团队。我们参考了国际前沿的神经可塑性研究，开发了这套专门针对中国老年人的在线训练平台。
                 </p>
                 <p>
                    不同于枯燥的医疗测试，我们的每一个训练都设计成了生活化的场景：逛菜市场、打麻将、做饭。我们相信，只有好玩，才能坚持；只有坚持，才有效。
                 </p>
              </div>
           </div>
           
           {/* Illustration instead of Photo */}
           <div className="bg-[#FFF3E0] rounded-[3rem] p-12 relative flex items-center justify-center transform rotate-2 shadow-inner">
               <div className="absolute inset-0 opacity-50" style={{backgroundImage: 'repeating-linear-gradient(45deg, #FFE0B2 0, #FFE0B2 10px, transparent 10px, transparent 20px)'}}></div>
               <div className="relative z-10 text-center">
                  <div className="bg-white p-6 rounded-full inline-block shadow-lg mb-4 text-orange-500">
                      <Heart size={64} fill="currentColor" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#E65100]">用爱设计</h3>
                  <p className="text-[#E65100]/70 mt-2 font-bold">专为长辈打造</p>
               </div>
           </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
           <ValueCard 
             icon={<Shield size={32} />} 
             title="科学严谨" 
             desc="基于 Stroop、N-Back 等经典认知心理学范式设计，确保训练有效性。" 
             color="bg-blue-100 text-blue-600"
           />
           <ValueCard 
             icon={<Smile size={32} />} 
             title="简单易用" 
             desc="大字体、高对比度、简单的操作逻辑，没有任何互联网门槛。" 
             color="bg-green-100 text-green-600"
           />
           <ValueCard 
             icon={<Users size={32} />} 
             title="公益普惠" 
             desc="基础训练完全免费，致力于普及全民脑健康知识。" 
             color="bg-orange-100 text-orange-600"
           />
        </div>

        {/* Contact */}
        <div className="bg-white rounded-3xl p-8 md:p-12 text-center border-2 border-gray-100 shadow-xl">
           <h2 className="text-3xl font-bold text-gray-800 mb-10">联系我们</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ContactItem icon={<Phone />} label="客服热线" value="400-123-4567" />
              <ContactItem icon={<Mail />} label="电子邮箱" value="support@brainlife.cn" />
              <ContactItem icon={<MapPin />} label="地址" value="广东工业大学东风路校区" />
           </div>
        </div>

      </div>
    </div>
  );
};

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; color: string }> = ({ icon, title, desc, color }) => (
   <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${color}`}>
         {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{desc}</p>
   </div>
);

const ContactItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
   <div className="flex flex-col items-center group">
      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 shadow-sm mb-4 text-xl group-hover:bg-[#7B1FA2] group-hover:text-white transition-colors">
         {icon}
      </div>
      <div className="text-gray-400 text-sm mb-1 font-bold tracking-wider uppercase">{label}</div>
      <div className="text-lg font-bold text-gray-800">{value}</div>
   </div>
);

export default About;