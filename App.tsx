
import React, { useState } from 'react';
import { Home, Book, Calculator, Globe, Music, PenTool, ArrowLeft, BarChart2, Star, ChevronDown, Search, User, Bell, Coins } from 'lucide-react';
import { StatsProvider, useStats } from './StatsContext';
import HomeSection from './sections/HomeSection';
import EnglishSection from './sections/EnglishSection';
import MathSection from './sections/MathSection';
import GKSection from './sections/GKSection';
import RhymesSection from './sections/RhymesSection';
import DrawingSection from './sections/DrawingSection';
import ProgressSection from './sections/ProgressSection';
import { SectionId } from './types';

const AppContent: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<SectionId>('home');
  const { stats } = useStats();

  const renderSection = () => {
    switch (currentSection) {
      case 'english': return <EnglishSection onBack={() => setCurrentSection('home')} />;
      case 'math': return <MathSection onBack={() => setCurrentSection('home')} />;
      case 'gk': return <GKSection onBack={() => setCurrentSection('home')} />;
      case 'rhymes': return <RhymesSection onBack={() => setCurrentSection('home')} />;
      case 'drawing': return <DrawingSection onBack={() => setCurrentSection('home')} />;
      case 'progress': return <ProgressSection onBack={() => setCurrentSection('home')} />;
      default: return <HomeSection onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden antialiased font-['Quicksand']">
      {/* GLOBAL LEVEL SIDEBAR */}
      <aside className="w-16 md:w-20 bg-white border-r border-gray-100 flex flex-col items-center py-6 gap-4 shrink-0 shadow-sm z-50">
        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-green-200">
           <Star fill="white" size={20} />
        </div>
        {[1, 2, 3, 4, 5, 6].map(level => (
           <div key={level} className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center transition-all ${stats.level >= level ? 'bg-green-50 text-green-600 font-bold scale-110 shadow-sm' : 'text-gray-300 opacity-50'}`}>
              <span className="text-[10px] uppercase font-black">{level}</span>
              <Star size={14} fill={stats.level >= level ? "currentColor" : "none"} strokeWidth={3} />
           </div>
        ))}
        <div className="mt-auto">
           <div className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white overflow-hidden shadow-sm">
              <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Felix" alt="User" />
           </div>
        </div>
      </aside>

      {/* CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* TOP HEADER */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-8 gap-4 shrink-0 z-40">
          <div className="flex items-center gap-2 text-sm">
            <button 
              onClick={() => setCurrentSection('home')}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-gray-600 font-bold"
            >
               <Book size={16} /> 
               <span>Kidzmate Series</span>
               <ChevronDown size={14} />
            </button>
            <span className="text-gray-300">/</span>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl text-gray-500">
               <span className="font-bold">Term 1 Textbook</span>
            </div>
          </div>
          
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-100 shadow-sm group transition-all hover:scale-105">
              <Coins className="text-yellow-500 fill-current group-hover:animate-bounce" size={18} />
              <span className="font-black text-yellow-700 text-sm whitespace-nowrap">{stats.coins} Coins</span>
            </div>
            <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full border border-green-100 shadow-sm transition-all hover:scale-105">
              <Star className="text-green-500 fill-current" size={18} />
              <span className="font-black text-green-700 text-sm whitespace-nowrap">{stats.stars} Stars</span>
            </div>
            <div className="h-8 w-[1px] bg-gray-100 mx-1"></div>
            <button className="p-2 text-gray-400 hover:text-gray-600 relative">
               <Bell size={20}/>
               <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <main className="flex-1 overflow-hidden p-4 md:p-6 lg:p-8">
          <div className="h-full w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden relative">
            {renderSection()}
          </div>
        </main>

        {/* DESKTOP FLOATING NAVIGATION */}
        <div className="hidden md:flex fixed bottom-10 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2rem] border border-white/50 p-2 gap-2 z-[60]">
           <NavButton active={currentSection === 'home'} onClick={() => setCurrentSection('home')} icon={<Home />} label="Home" color="text-pink-500" />
           <NavButton active={currentSection === 'english'} onClick={() => setCurrentSection('english')} icon={<Book />} label="ABC" color="text-blue-500" />
           <NavButton active={currentSection === 'math'} onClick={() => setCurrentSection('math')} icon={<Calculator />} label="123" color="text-orange-500" />
           <NavButton active={currentSection === 'gk'} onClick={() => setCurrentSection('gk')} icon={<Globe />} label="GK" color="text-green-500" />
           <NavButton active={currentSection === 'progress'} onClick={() => setCurrentSection('progress')} icon={<BarChart2 />} label="Stats" color="text-indigo-500" />
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <StatsProvider>
    <AppContent />
  </StatsProvider>
);

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string; color?: string }> = ({ active, onClick, icon, label, color = "text-green-500" }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-3 rounded-[1.5rem] transition-all duration-300 ${active ? `${color} bg-white shadow-md ring-1 ring-gray-100 font-black scale-105` : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
  >
    {React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size: 22 })}
    <span className="text-[11px] uppercase tracking-[0.15em] font-black">{label}</span>
  </button>
);

export default App;
