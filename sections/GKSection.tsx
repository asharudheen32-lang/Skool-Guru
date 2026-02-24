
import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft, User, Dog, Briefcase } from 'lucide-react';

const GKSection: React.FC<{ onBack: () => void }> = () => {
  const [mode, setMode] = useState<'menu' | 'body' | 'animals' | 'helpers'>('menu');

  const triggerWin = () => {
    confetti({ particleCount: 100, spread: 70, colors: ['#10b981', '#34d399'] });
  };

  if (mode === 'menu') {
    return (
      <div className="space-y-6 py-4 animate-in fade-in slide-in-from-bottom duration-500">
        <MenuButton title="My Body" desc="Eyes, Ears, Nose & more" icon={<User size={32}/>} color="bg-pink-500" onClick={() => setMode('body')} />
        <MenuButton title="Animal Friends" desc="Wild & Domestic animals" icon={<Dog size={32}/>} color="bg-orange-500" onClick={() => setMode('animals')} />
        <MenuButton title="Our Helpers" desc="Doctors, Teachers & more" icon={<Briefcase size={32}/>} color="bg-green-500" onClick={() => setMode('helpers')} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button onClick={() => setMode('menu')} className="text-green-600 font-bold flex items-center gap-1"><ChevronLeft size={20}/> Back to Topics</button>
      {mode === 'body' && <BodyPartsGame onWin={triggerWin} />}
      {mode === 'animals' && <AnimalsGame onWin={triggerWin} />}
      {mode === 'helpers' && <HelpersGame onWin={triggerWin} />}
    </div>
  );
};

const MenuButton: React.FC<{ title: string, desc: string, icon: React.ReactNode, color: string, onClick: () => void }> = ({ title, desc, icon, color, onClick }) => (
    <button onClick={onClick} className={`${color} w-full p-6 rounded-[2rem] text-left text-white shadow-lg flex items-center gap-6 hover:scale-[1.02] active:scale-95 transition-all border-b-4 border-black/20`}>
        <div className="bg-white/20 p-4 rounded-2xl">{icon}</div>
        <div>
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="opacity-80 font-medium">{desc}</p>
        </div>
    </button>
);

const BodyPartsGame: React.FC<{ onWin: () => void }> = ({ onWin }) => {
    const parts = [
        { name: 'Eyes', icon: '👀', task: 'to See' },
        { name: 'Ears', icon: '👂', task: 'to Hear' },
        { name: 'Nose', icon: '👃', task: 'to Smell' },
        { name: 'Tongue', icon: '👅', task: 'to Taste' },
        { name: 'Hands', icon: '✋', task: 'to Touch' }
    ];
    const [currentIdx, setCurrentIdx] = useState(0);
    const p = parts[currentIdx];

    const next = () => {
        onWin();
        setCurrentIdx((prev) => (prev + 1) % parts.length);
    };

    return (
        <div className="bg-pink-50 p-8 rounded-[3rem] text-center space-y-8 animate-in zoom-in duration-300 border-4 border-pink-100">
            <h3 className="text-3xl font-bold text-pink-600">I use my...</h3>
            <div className="text-[120px] drop-shadow-xl">{p.icon}</div>
            <div className="space-y-2">
                <p className="text-4xl font-black text-pink-500 uppercase tracking-widest">{p.name}</p>
                <p className="text-2xl text-gray-500 font-bold italic">{p.task}!</p>
            </div>
            <button onClick={next} className="w-full bg-pink-500 text-white font-bold py-5 rounded-2xl text-2xl shadow-lg bubbly-button">Next Part! ✨</button>
        </div>
    );
};

const AnimalsGame: React.FC<{ onWin: () => void }> = ({ onWin }) => {
    const [question, setQuestion] = useState({ text: 'Who is the King of the Jungle?', answer: '🦁', options: ['🦁', '🦒', '🐘', '🐒'] });

    const check = (opt: string) => {
        if (opt === question.answer) {
            onWin();
            setQuestion({ text: 'Who has a very long neck?', answer: '🦒', options: ['🐶', '🦒', '🐷', '🐱'] });
        }
    };

    return (
        <div className="bg-orange-50 p-8 rounded-[3rem] text-center space-y-8 animate-in slide-in-from-bottom duration-300 border-4 border-orange-100">
            <h3 className="text-3xl font-bold text-orange-700">{question.text}</h3>
            <div className="grid grid-cols-2 gap-4">
                {question.options.map(opt => (
                    <button 
                        key={opt} 
                        onClick={() => check(opt)}
                        className="bg-white p-10 rounded-[2.5rem] shadow-md hover:shadow-xl text-7xl hover:scale-105 active:scale-90 transition-all bubbly-button"
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
};

const HelpersGame: React.FC<{ onWin: () => void }> = ({ onWin }) => {
    const helpers = [
        { role: 'Doctor', icon: '🩺', person: '👨‍⚕️' },
        { role: 'Teacher', icon: '📚', person: '👩‍🏫' },
        { role: 'Farmer', icon: '🚜', person: '👨‍🌾' },
        { role: 'Chef', icon: '🍳', person: '👨‍🍳' }
    ];
    const [idx, setIdx] = useState(0);
    const h = helpers[idx];

    const next = () => {
        onWin();
        setIdx((prev) => (prev + 1) % helpers.length);
    };

    return (
        <div className="bg-green-50 p-8 rounded-[3rem] text-center space-y-8 animate-in zoom-in duration-300 border-4 border-green-100">
            <h3 className="text-3xl font-bold text-green-700">Meet the <span className="underline decoration-green-300">{h.role}</span>!</h3>
            <div className="flex items-center justify-center gap-6">
                <div className="text-9xl bg-white p-6 rounded-full shadow-lg border-4 border-green-200">{h.person}</div>
                <div className="text-7xl animate-bounce">➡️</div>
                <div className="text-8xl bg-green-200 p-6 rounded-3xl shadow-lg border-4 border-white">{h.icon}</div>
            </div>
            <p className="text-2xl text-green-800 font-medium">They help us every day!</p>
            <button onClick={next} className="w-full bg-green-600 text-white font-bold py-5 rounded-2xl text-2xl shadow-lg bubbly-button">See Next Helper 🏥</button>
        </div>
    );
}

export default GKSection;
