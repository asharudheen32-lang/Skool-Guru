
import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft, Hash, Shapes, Layers } from 'lucide-react';
import { useStats } from '../StatsContext';

const MathSection: React.FC<{ onBack: () => void }> = () => {
  const [mode, setMode] = useState<'menu' | 'count' | 'shapes' | 'patterns'>('menu');
  const { addStars, recordAttempt } = useStats();

  const triggerWin = (stars: number = 20) => {
    addStars(stars);
    confetti({ 
        particleCount: 100, 
        spread: 70, 
        colors: ['#f97316', '#fbbf24'],
        origin: { y: 0.8 }
    });
  };

  if (mode === 'menu') {
    return (
      <div className="space-y-6 py-4 animate-in fade-in slide-in-from-bottom duration-500">
        <MenuButton title="Magic Numbers" desc="Count 1 to 10" icon={<Hash size={32}/>} color="bg-orange-500" onClick={() => setMode('count')} />
        <MenuButton title="Shape World" desc="Circles, Squares & more" icon={<Shapes size={32}/>} color="bg-blue-500" onClick={() => setMode('shapes')} />
        <MenuButton title="What Next?" desc="Fun patterns game" icon={<Layers size={32}/>} color="bg-green-500" onClick={() => setMode('patterns')} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button onClick={() => setMode('menu')} className="text-orange-500 font-bold flex items-center gap-1"><ChevronLeft size={20}/> Back to Math</button>
      {mode === 'count' && <CountingGame onWin={() => triggerWin(25)} onAttempt={(isCorrect) => recordAttempt(isCorrect)} />}
      {mode === 'shapes' && <ShapesGame onWin={() => triggerWin(15)} onAttempt={(isCorrect) => recordAttempt(isCorrect)} />}
      {mode === 'patterns' && <PatternsGame onWin={() => triggerWin(30)} onAttempt={(isCorrect) => recordAttempt(isCorrect)} />}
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

const CountingGame: React.FC<{ onWin: () => void, onAttempt: (correct: boolean) => void }> = ({ onWin, onAttempt }) => {
    const [target, setTarget] = useState(6);
    const [current, setCurrent] = useState(0);

    const handleFruitClick = () => {
        if (current < target) {
            setCurrent(c => {
                const n = c + 1;
                onAttempt(true);
                if (n === target) onWin();
                return n;
            });
        }
    };

    const reset = () => {
        setTarget(Math.floor(Math.random() * 7) + 3);
        setCurrent(0);
    }

    return (
        <div className="bg-orange-50 p-8 rounded-[3rem] text-center space-y-8 animate-in zoom-in duration-300 border-4 border-orange-100">
            <h3 className="text-3xl font-bold text-orange-600">Put <span className="text-5xl text-orange-500">{target}</span> Oranges in the Basket!</h3>
            <div className="relative h-48 bg-orange-100 rounded-3xl border-dashed border-4 border-orange-300 flex items-center justify-center overflow-hidden">
                <div className="flex flex-wrap gap-2 p-4 justify-center">
                    {Array.from({ length: current }).map((_, i) => (
                        <span key={i} className="text-5xl animate-bounce">🍊</span>
                    ))}
                </div>
                {current === 0 && <span className="text-orange-300 font-bold italic">Tap the oranges below!</span>}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
                {current < target ? (
                    <button onClick={handleFruitClick} className="text-7xl hover:scale-110 active:scale-90 transition-transform bubbly-button">🍊</button>
                ) : (
                    <button onClick={reset} className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-lg">Play Again! 🔄</button>
                )}
            </div>
            <div className="text-2xl font-bold text-orange-400">Basket: {current} / {target}</div>
        </div>
    );
}

const ShapesGame: React.FC<{ onWin: () => void, onAttempt: (correct: boolean) => void }> = ({ onWin, onAttempt }) => {
    const shapes = [
        { name: 'Circle', icon: '⭕', color: 'text-red-500' },
        { name: 'Square', icon: '🟦', color: 'text-blue-500' },
        { name: 'Triangle', icon: '🔺', color: 'text-yellow-600' },
        { name: 'Star', icon: '⭐', color: 'text-amber-400' }
    ];
    const [target, setTarget] = useState(shapes[0]);

    const handleChoice = (s: typeof shapes[0]) => {
        if (s.name === target.name) {
            onAttempt(true);
            onWin();
            setTarget(shapes[Math.floor(Math.random() * shapes.length)]);
        } else {
            onAttempt(false);
            alert("Oops! Look closer 🕵️");
        }
    };

    return (
        <div className="bg-blue-50 p-8 rounded-[3rem] text-center space-y-8 animate-in slide-in-from-right duration-300 border-4 border-blue-100">
            <h3 className="text-3xl font-bold text-blue-600 italic">Find the <span className={`text-4xl underline ${target.color}`}>{target.name}</span>!</h3>
            <div className="grid grid-cols-2 gap-6">
                {shapes.map(s => (
                    <button 
                        key={s.name} 
                        onClick={() => handleChoice(s)}
                        className="bg-white p-8 rounded-[2rem] shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95"
                    >
                        <span className="text-7xl">{s.icon}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

const PatternsGame: React.FC<{ onWin: () => void, onAttempt: (correct: boolean) => void }> = ({ onWin, onAttempt }) => {
    const patterns = [
        { sequence: ['🍎', '🍌', '🍎', '🍌'], answer: '🍎', options: ['🍎', '🍌'] },
        { sequence: ['🐶', '🐱', '🐶', '🐱'], answer: '🐶', options: ['🐶', '🐱'] },
        { sequence: ['🌞', '🌙', '🌞', '🌙'], answer: '🌞', options: ['🌞', '🌙'] }
    ];
    const [currentIdx, setCurrentIdx] = useState(0);
    const p = patterns[currentIdx];

    const handleChoice = (choice: string) => {
        if (choice === p.answer) {
            onAttempt(true);
            onWin();
            setCurrentIdx((prev) => (prev + 1) % patterns.length);
        } else {
            onAttempt(false);
        }
    };

    return (
        <div className="bg-green-50 p-8 rounded-[3rem] text-center space-y-8 animate-in slide-in-from-left duration-300 border-4 border-green-100">
            <h3 className="text-3xl font-bold text-green-700">What comes next?</h3>
            <div className="flex justify-center gap-3 bg-white p-6 rounded-3xl shadow-inner">
                {p.sequence.map((icon, i) => (
                    <span key={i} className="text-5xl">{icon}</span>
                ))}
                <span className="text-5xl text-green-200 border-b-4 border-green-300 border-dashed w-12 h-12">?</span>
            </div>
            <div className="flex justify-center gap-6">
                {p.options.map(opt => (
                    <button 
                        key={opt} 
                        onClick={() => handleChoice(opt)}
                        className="bg-white p-6 rounded-2xl shadow-lg text-6xl hover:scale-110 active:scale-90 transition-transform bubbly-button"
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default MathSection;
