
import React, { useState } from 'react';
import { Play, Pause, Music as MusicIcon } from 'lucide-react';

const RHYMES = [
  { 
    title: 'ABC Song', 
    lyrics: 'A B C D E F G...\nH I J K L M N O P...\nQ R S, T U V...\nW X, Y and Z...\nNow I know my ABC...',
    color: 'bg-blue-400',
    icon: '🔡'
  },
  { 
    title: 'Bits of Paper', 
    lyrics: 'Bits of paper,\nBits of paper,\nLying on the floor,\nLying on the floor,\nMakes the place untidy,\nPick them up!',
    color: 'bg-green-400',
    icon: '📄'
  },
  { 
    title: 'Johny Johny', 
    lyrics: 'Johny Johny, Yes Papa!\nEating sugar? No Papa!\nTelling a lie? No Papa!\nOpen your mouth! Ha! Ha! Ha!',
    color: 'bg-pink-400',
    icon: '👦'
  }
];

const RhymesSection: React.FC<{ onBack: () => void }> = () => {
  const [activeRhyme, setActiveRhyme] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-2">
        <MusicIcon /> Let's Sing!
      </h2>

      <div className="flex flex-col gap-4">
        {RHYMES.map((rhyme, idx) => (
          <div 
            key={idx} 
            className={`rounded-3xl shadow-lg transition-all overflow-hidden ${activeRhyme === idx ? 'ring-4 ring-purple-300' : ''}`}
          >
            <button 
              onClick={() => setActiveRhyme(activeRhyme === idx ? null : idx)}
              className={`w-full p-6 flex items-center justify-between text-white ${rhyme.color} transition-all hover:opacity-90`}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{rhyme.icon}</span>
                <span className="text-2xl font-bold">{rhyme.title}</span>
              </div>
              {activeRhyme === idx ? <Pause size={32} /> : <Play size={32} />}
            </button>

            {activeRhyme === idx && (
              <div className="bg-white p-6 animate-in slide-in-from-top duration-300">
                <pre className="text-lg text-gray-700 font-medium whitespace-pre-wrap leading-relaxed text-center italic">
                  {rhyme.lyrics}
                </pre>
                <div className="mt-6 flex justify-center">
                   <div className="flex gap-2">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full bg-purple-200 animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RhymesSection;
