
import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { LetterInfo } from '../types';
import { ChevronRight, BookOpen, PenTool, Volume2, Settings, CheckCircle2, Star, Coins, Sparkles, X, MessageCircle } from 'lucide-react';
import { useStats } from '../StatsContext';
import { GoogleGenAI } from "@google/genai";

const FULL_ALPHABET: LetterInfo[] = [
  { id: 'alphabet-a', letter: 'A', small: 'a', color: 'text-yellow-500', examples: [{word: 'Apple', icon: '🍎'}, {word: 'Ant', icon: '🐜'}, {word: 'Airplane', icon: '✈️'}] },
  { id: 'alphabet-b', letter: 'B', small: 'b', color: 'text-blue-500', examples: [{word: 'Ball', icon: '⚽'}, {word: 'Bee', icon: '🐝'}, {word: 'Bus', icon: '🚌'}] },
  { id: 'alphabet-c', letter: 'C', small: 'c', color: 'text-green-500', examples: [{word: 'Cat', icon: '🐱'}, {word: 'Cup', icon: '☕'}, {word: 'Clock', icon: '⏰'}] },
  { id: 'alphabet-d', letter: 'D', small: 'd', color: 'text-orange-500', examples: [{word: 'Dog', icon: '🐶'}, {word: 'Duck', icon: '🦆'}, {word: 'Doll', icon: '🪆'}] },
  { id: 'alphabet-e', letter: 'E', small: 'e', color: 'text-purple-500', examples: [{word: 'Egg', icon: '🥚'}, {word: 'Elephant', icon: '🐘'}, {word: 'Eagle', icon: '🦅'}] },
  { id: 'alphabet-f', letter: 'F', small: 'f', color: 'text-pink-500', examples: [{word: 'Fish', icon: '🐟'}, {word: 'Frog', icon: '🐸'}, {word: 'Fan', icon: '🛸'}] },
  { id: 'alphabet-g', letter: 'G', small: 'g', color: 'text-teal-500', examples: [{word: 'Grapes', icon: '🍇'}, {word: 'Goat', icon: '🐐'}, {word: 'Guitar', icon: '🎸'}] },
];

const EnglishSection: React.FC<{ onBack: () => void }> = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [discoveredItems, setDiscoveredItems] = useState<string[]>([]);
  const [isDrawMode, setIsDrawMode] = useState(false);
  const [isAnimatingCoins, setIsAnimatingCoins] = useState(false);
  const [guruMessage, setGuruMessage] = useState<string | null>(null);
  const [isGuruLoading, setIsGuruLoading] = useState(false);
  
  const { addStars, addCoins, completeStep, stats } = useStats();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const letter = FULL_ALPHABET[currentIdx];

  useEffect(() => {
    setDiscoveredItems([]);
    if (isDrawMode) clearCanvas();
  }, [currentIdx]);

  const triggerConfetti = (type: 'gold' | 'multi' = 'multi') => {
    confetti({ 
      particleCount: 150, 
      spread: 80, 
      origin: { y: 0.6 },
      colors: type === 'gold' ? ['#eab308', '#facc15', '#fde047'] : undefined
    });
  };

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const askGuru = async () => {
    setIsGuruLoading(true);
    setGuruMessage(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are 'Guru', a friendly magical teaching elephant for a 4-year-old child. 
        Explain the letter '${letter.letter}' in 2 very short sentences. 
        Then give them a tiny 'Magic Task' to do (like touching their nose or jumping). 
        Keep it very simple and exciting.`,
      });
      const text = response.text;
      setGuruMessage(text);
      speak(text);
    } catch (e) {
      const fallback = `The letter ${letter.letter} is super! Can you find 3 things that start with ${letter.letter}?`;
      setGuruMessage(fallback);
      speak(fallback);
    } finally {
      setIsGuruLoading(false);
    }
  };

  const handleDiscovery = (word: string) => {
    if (!discoveredItems.includes(word)) {
      setDiscoveredItems(prev => [...prev, word]);
      speak(word);
      if (discoveredItems.length + 1 === letter.examples.length) {
        setTimeout(() => speak(`Awesome! You found all ${letter.letter} words!`), 600);
      }
    } else {
      speak(word);
    }
  };

  const handleNext = () => {
    if (discoveredItems.length === letter.examples.length) {
      triggerConfetti('gold');
      addStars(10);
      addCoins(50);
      setIsAnimatingCoins(true);
      completeStep(letter.id);
      
      setTimeout(() => {
        setIsAnimatingCoins(false);
        if (currentIdx < FULL_ALPHABET.length - 1) {
          setCurrentIdx(prev => prev + 1);
        } else {
          speak("You are a superstar! You finished the whole book!");
        }
      }, 2000);
    } else {
      speak("Find all the pictures first!");
    }
  };

  // Canvas Drawing setup
  useEffect(() => {
    if (isDrawMode && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#3b82f6';
      }
    }
  }, [isDrawMode]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawMode) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    ctx?.beginPath();
    ctx?.moveTo(x, y);
  };

  const drawAction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !isDrawMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    ctx?.lineTo(x, y);
    ctx?.stroke();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const isAllFound = discoveredItems.length === letter.examples.length;

  return (
    <div className="flex h-full bg-white relative overflow-hidden select-none">
      {/* SIDEBAR NAVIGATION */}
      <div className="w-16 md:w-20 border-r border-gray-100 flex flex-col items-center py-8 gap-4 shrink-0 bg-white z-40 shadow-sm">
        {FULL_ALPHABET.map((item, i) => (
          <button 
            key={item.id}
            onClick={() => setCurrentIdx(i)}
            className={`flex flex-col items-center gap-1 transition-all relative ${currentIdx === i ? 'scale-110' : 'opacity-40 hover:opacity-100'}`}
          >
            <span className={`text-[11px] font-black ${currentIdx === i ? 'text-green-600' : 'text-gray-400'}`}>
              {i + 1}
            </span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${currentIdx === i ? 'bg-green-100' : ''}`}>
               <Star 
                 size={20} 
                 className={stats.completedSteps.includes(item.id) ? 'text-green-500 fill-current' : 'text-gray-300'} 
                 strokeWidth={3}
               />
            </div>
            {currentIdx === i && <div className="absolute -right-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-green-500 rounded-l-full shadow-sm" />}
          </button>
        ))}
      </div>

      {/* MAIN ACTIVITY AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-white relative">
        {/* INTERACTIVE TOOLBAR */}
        <div className="flex items-center justify-between px-8 py-4 border-b border-gray-50 bg-white/90 backdrop-blur-md z-[50]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-5 py-2.5 bg-green-50 text-green-700 rounded-2xl font-black text-sm border border-green-100 shadow-sm">
              <BookOpen size={20} strokeWidth={3} />
              <span>Alphabet Fun</span>
            </div>
            <div className="h-6 w-[1px] bg-gray-100"></div>
            <button 
              onClick={() => {
                setIsDrawMode(!isDrawMode);
                if (!isDrawMode) speak("Let's trace the letter!");
              }}
              className={`p-3 rounded-2xl transition-all shadow-sm active:scale-90 ${isDrawMode ? 'bg-blue-500 text-white rotate-3 shadow-blue-200' : 'bg-gray-50 text-gray-400 hover:text-blue-500 hover:bg-white border border-gray-100'}`}
              title="Tracing Mode"
            >
              <PenTool size={22} strokeWidth={3} />
            </button>
            {isDrawMode && (
              <button onClick={clearCanvas} className="text-[10px] font-black text-red-400 hover:text-red-600 transition-colors uppercase tracking-widest bg-red-50 px-2 py-1 rounded-lg">Clear Canvas</button>
            )}
          </div>

          <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
               {['A', 'D'].map(l => (
                 <div key={l} className="w-9 h-9 rounded-full border-2 border-white bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs shadow-sm">{l}</div>
               ))}
               <div className="w-9 h-9 rounded-full border-2 border-white bg-gray-50 text-gray-300 flex items-center justify-center shadow-sm"><Settings size={16}/></div>
             </div>
             <button 
               onClick={askGuru}
               disabled={isGuruLoading}
               className="group flex items-center gap-2 text-xs font-black text-blue-600 bg-blue-50 px-5 py-2.5 rounded-full hover:bg-blue-100 transition-all uppercase tracking-widest border border-blue-200 shadow-sm active:scale-95 disabled:opacity-50"
             >
               {isGuruLoading ? (
                 <Sparkles className="animate-spin text-blue-400" size={16} />
               ) : (
                 <MessageCircle className="group-hover:animate-bounce" size={16} />
               )}
               Help with Guru
             </button>
          </div>
        </div>

        {/* LEARNING CANVAS */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative bg-white z-0">
          
          {/* Drawing Layer */}
          <canvas 
            ref={canvasRef}
            className={`absolute inset-0 z-10 cursor-crosshair touch-none transition-opacity bg-transparent ${isDrawMode ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            width={1200}
            height={800}
            onMouseDown={startDrawing}
            onMouseMove={drawAction}
            onMouseUp={() => setIsDrawing(false)}
            onMouseLeave={() => setIsDrawing(false)}
            onTouchStart={startDrawing}
            onTouchMove={drawAction}
            onTouchEnd={() => setIsDrawing(false)}
          />

          {/* Large Interactive Letter - Enhanced Visibility */}
          <div className={`relative mb-10 md:mb-14 transition-all ${isDrawMode ? 'z-0 opacity-80' : 'z-20 scale-110'}`}>
            <button 
              onClick={() => speak(`The letter ${letter.letter}`)}
              className={`text-[220px] md:text-[340px] font-black ${letter.color} leading-none tracking-tighter drop-shadow-2xl transition-all active:scale-95 select-none`}
              style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.05)' }}
            >
              {letter.letter}{letter.small}
            </button>
            <button 
              onClick={() => speak(letter.letter)}
              className="absolute -right-10 top-1/2 -translate-y-1/2 bg-gray-900 text-white p-5 rounded-3xl shadow-2xl hover:scale-110 active:scale-90 transition-all z-[30] border-b-4 border-black"
            >
              <Volume2 size={32} strokeWidth={3} />
            </button>
          </div>

          {/* Discovery Grid */}
          <div className={`grid grid-cols-3 gap-6 md:gap-14 w-full max-w-5xl px-4 transition-all duration-500 ${isDrawMode ? 'opacity-20 pointer-events-none' : 'z-20'}`}>
             {letter.examples.map((ex, i) => {
               const found = discoveredItems.includes(ex.word);
               return (
                 <div key={i} className="flex flex-col items-center group relative">
                   <button 
                     onClick={() => handleDiscovery(ex.word)}
                     className={`relative w-40 h-40 md:w-56 md:h-56 rounded-[3rem] flex items-center justify-center text-7xl md:text-[10rem] transition-all transform active:scale-90 duration-300
                       ${found 
                         ? 'bg-white border-4 border-green-400 shadow-[0_20px_60px_rgba(34,197,94,0.3)] scale-105' 
                         : 'bg-gray-50 border-4 border-dashed border-gray-100 hover:border-green-200 hover:bg-white hover:shadow-xl'}`}
                   >
                     <span className={`${found ? 'animate-bounce drop-shadow-lg' : 'grayscale opacity-30 scale-90'}`}>{ex.icon}</span>
                     {found && (
                       <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-2xl p-2.5 shadow-lg animate-in zoom-in duration-500 rotate-12 ring-4 ring-white">
                         <CheckCircle2 size={30} strokeWidth={4} />
                       </div>
                     )}
                   </button>
                   <span className={`mt-6 text-2xl md:text-5xl font-black transition-all tracking-tighter uppercase 
                     ${found ? 'text-red-500 scale-110' : 'text-gray-200 group-hover:text-gray-400'}`}>
                     {ex.word}
                   </span>
                 </div>
               );
             })}
          </div>

          {/* GURU MESSAGE MODAL */}
          {guruMessage && (
            <div className="absolute inset-0 z-[100] flex items-center justify-center p-8 animate-in fade-in zoom-in duration-300 bg-blue-900/40 backdrop-blur-md">
               <div className="bg-white rounded-[3rem] p-10 max-w-2xl w-full shadow-[0_30px_100px_rgba(0,0,0,0.2)] border-8 border-blue-50 relative flex flex-col items-center text-center">
                  <button onClick={() => setGuruMessage(null)} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-500">
                    <X size={24} />
                  </button>
                  <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center text-6xl mb-6 shadow-inner animate-bounce">🐘</div>
                  <h3 className="text-4xl font-black text-blue-600 mb-4 tracking-tight">Guru says...</h3>
                  <p className="text-2xl font-bold text-gray-700 leading-relaxed mb-8">
                    "{guruMessage}"
                  </p>
                  <button 
                    onClick={() => {
                       addCoins(10);
                       setGuruMessage(null);
                       speak("Bonus coins for listening to Guru!");
                    }}
                    className="bg-blue-500 text-white px-10 py-5 rounded-[2rem] font-black text-2xl shadow-xl hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 border-b-4 border-blue-700"
                  >
                    GOT IT, GURU! +10 🪙
                  </button>
               </div>
            </div>
          )}

          {/* Coin Reward Animation Overlay */}
          {isAnimatingCoins && (
            <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl animate-in fade-in duration-300">
               <div className="relative">
                  <Coins className="text-yellow-500 w-64 h-64 animate-bounce" />
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-7xl font-black text-yellow-600 whitespace-nowrap drop-shadow-2xl animate-pulse">
                    +50 COINS!
                  </div>
               </div>
               <div className="text-5xl font-black text-green-600 mt-12 tracking-tighter animate-in slide-in-from-bottom duration-700">
                  TREASURE UNLOCKED!
               </div>
            </div>
          )}

          {/* Navigation/Finish Button */}
          {isAllFound && !isAnimatingCoins && (
            <div className="absolute bottom-10 right-10 animate-in slide-in-from-right duration-500 z-30">
              <button 
                onClick={handleNext}
                className="bg-green-500 text-white px-14 py-7 rounded-[3rem] font-black text-4xl shadow-[0_25px_60px_rgba(34,197,94,0.4)] flex items-center gap-4 hover:bg-green-600 transition-all hover:scale-105 active:scale-95 border-b-8 border-green-700"
              >
                FINISH STEP <ChevronRight size={48} strokeWidth={5} />
              </button>
            </div>
          )}

          {!isAllFound && !guruMessage && (
             <div className="absolute bottom-10 text-gray-400 font-black text-xl animate-pulse tracking-widest uppercase opacity-60 flex items-center gap-3">
               <Sparkles className="text-yellow-400" />
               Find all pictures to earn coins! 🪙
               <Sparkles className="text-yellow-400" />
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnglishSection;
