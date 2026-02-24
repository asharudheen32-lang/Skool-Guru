
import React from 'react';
import { SectionId } from '../types';
import { Star, PlayCircle, Book, Calculator, Globe, Music } from 'lucide-react';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
}

const HomeSection: React.FC<HomeSectionProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-white p-10 animate-in fade-in zoom-in duration-700">
      <div className="flex justify-between items-start mb-12">
        <div>
          <h1 className="text-6xl text-pink-600 mb-2">Welcome Back!</h1>
          <p className="text-xl text-gray-400 font-medium">What would you like to learn today?</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="p-4 bg-yellow-50 rounded-3xl border-2 border-yellow-100 flex items-center gap-3">
              <Star className="text-yellow-500 fill-current" size={32} />
              <div>
                <p className="text-xs font-bold text-yellow-600 uppercase">Daily Goal</p>
                <p className="text-lg font-black text-yellow-700">80% Done</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 flex-1">
        <HomeCard 
          color="bg-[#3b82f6]" 
          title="ABC World" 
          desc="Letters & Phonics"
          icon={<Book size={48} />}
          onClick={() => onNavigate('english')}
        />
        <HomeCard 
          color="bg-[#f97316]" 
          title="Math Land" 
          desc="Numbers & Shapes"
          icon={<Calculator size={48} />}
          onClick={() => onNavigate('math')}
        />
        <HomeCard 
          color="bg-[#10b981]" 
          title="My World" 
          desc="Animals & Nature"
          icon={<Globe size={48} />}
          onClick={() => onNavigate('gk')}
        />
        <HomeCard 
          color="bg-[#8b5cf6]" 
          title="Fun Songs" 
          desc="Action Rhymes"
          icon={<Music size={48} />}
          onClick={() => onNavigate('rhymes')}
        />
      </div>

      <div className="mt-12 flex justify-center">
        <button 
          onClick={() => onNavigate('drawing')}
          className="group relative flex items-center gap-4 bg-gray-900 text-white px-12 py-6 rounded-[2.5rem] text-3xl font-black transition-all hover:scale-105 active:scale-95 shadow-2xl"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50"></div>
          <PlayCircle size={48} className="text-pink-500" />
          FREE DRAWING
        </button>
      </div>
    </div>
  );
};

const HomeCard = ({ color, title, desc, icon, onClick }: { color: string, title: string, desc: string, icon: React.ReactNode, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="group flex flex-col items-center p-8 rounded-[3rem] bg-gray-50 border border-gray-100 transition-all hover:shadow-xl hover:translate-y-[-8px] hover:bg-white"
  >
    <div className={`w-24 h-24 rounded-3xl ${color} text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-2xl font-black text-gray-800 mb-2">{title}</h3>
    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest text-center">{desc}</p>
  </button>
);

export default HomeSection;
