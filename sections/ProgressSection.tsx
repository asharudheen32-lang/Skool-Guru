
import React, { useEffect, useRef, useState } from 'react';
import { useStats } from '../StatsContext';
import { GoogleGenAI } from "@google/genai";
import { Brain, Heart, Zap, Target, BookOpen, Loader2, Sparkles, TrendingUp, HelpCircle, Activity, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
// Import Chart.js to fix the "Cannot find name 'Chart'" error
import Chart from 'chart.js/auto';

const ProgressSection: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { stats } = useStats();
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);
  const trendCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (radarCanvasRef.current) {
      // Fix: Use the imported Chart class for the radar chart
      new Chart(radarCanvasRef.current, {
        type: 'radar',
        data: {
          labels: ['Understanding', 'Engagement', 'Progress', 'Motivation', 'Confidence'],
          datasets: [{
            label: 'Student Performance',
            data: [
              Math.round((stats.correctAnswers / Math.max(1, stats.totalAttempts)) * 100),
              Math.min(100, stats.activitiesCompleted * 5),
              Math.min(100, (stats.activitiesCompleted / 20) * 100),
              stats.motivationScore,
              stats.confidenceScore
            ],
            fill: true,
            backgroundColor: 'rgba(34, 197, 94, 0.2)',
            borderColor: 'rgb(34, 197, 94)',
            pointBackgroundColor: 'rgb(34, 197, 94)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(34, 197, 94)'
          }]
        },
        options: {
          scales: {
            r: {
              angleLines: { display: false },
              suggestedMin: 0,
              suggestedMax: 100,
              ticks: { display: false }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }

    if (trendCanvasRef.current) {
        // Fix: Use the imported Chart class for the trend chart
        new Chart(trendCanvasRef.current, {
          type: 'line',
          data: {
            labels: ['Day 20', 'Day 21', 'Day 22', 'Day 23', 'Day 24', 'Day 25'],
            datasets: [
              { label: 'Performance', data: [70, 75, 78, 80, 85, 90], borderColor: 'rgb(34, 197, 94)', tension: 0.4 },
              { label: 'Understanding', data: [65, 70, 75, 78, 82, 85], borderColor: 'rgb(249, 115, 22)', tension: 0.4 }
            ]
          },
          options: {
            plugins: { legend: { display: false } },
            scales: { y: { min: 0, max: 100 } }
          }
        });
    }
  }, [stats]);

  const analyzeProgress = async () => {
    setLoading(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this LKG student's performance data for parents. Be warm.
        Stars: ${stats.stars}, Accuracy: ${Math.round((stats.correctAnswers / Math.max(1, stats.totalAttempts)) * 100)}%, Level: ${stats.level}.`,
      });
      setAnalysis(response.text);
      confetti({ particleCount: 100, spread: 70, colors: ['#22c55e'] });
    } catch (e) {
      setAnalysis("Teacher is recording grades! Try later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto">
      {/* HEADER STATS */}
      <div className="flex items-center justify-between">
         <div>
            <h2 className="text-3xl font-bold text-gray-800">Learning Insights</h2>
            <p className="text-gray-500 font-medium">March 2024 • {stats.activitiesCompleted} Activities Completed</p>
         </div>
         <div className="flex gap-2">
            <span className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-500 rounded-full text-xs font-bold border border-red-100">
               <div className="w-2 h-2 rounded-full bg-red-500"></div> Needs Work (0-33%)
            </span>
            <span className="flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-500 rounded-full text-xs font-bold border border-yellow-100">
               <div className="w-2 h-2 rounded-full bg-yellow-500"></div> Good (34-66%)
            </span>
            <span className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-500 rounded-full text-xs font-bold border border-green-100">
               <div className="w-2 h-2 rounded-full bg-green-500"></div> Excellent (67-100%)
            </span>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT PANEL: Detailed Levels */}
        <div className="space-y-6">
           <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-6">
              <ProgressRow label="Motivation Level" score={stats.motivationScore} />
              <ProgressRow label="Confidence Level" score={stats.confidenceScore} />
              <ProgressRow label="Problem Solving" score={85} />
           </div>

           <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4">Key Strengths</h4>
              <div className="flex flex-wrap gap-2">
                 <span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-sm font-medium border border-green-100">• Active Participation</span>
                 <span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-sm font-medium border border-green-100">• Creative Thinking</span>
                 <span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-sm font-medium border border-green-100">• Quick Learning</span>
              </div>
              <h4 className="font-bold text-gray-800 mt-6 mb-2">Learning Tips</h4>
              <p className="text-sm text-gray-500 italic leading-relaxed">• Regular practice with similar problems will help build confidence.</p>
              <p className="text-sm text-gray-500 italic leading-relaxed">• Try explaining concepts to others to reinforce understanding.</p>
           </div>
        </div>

        {/* RIGHT PANEL: Radar & Trends */}
        <div className="space-y-6">
           <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm flex flex-col items-center">
              <h4 className="font-bold text-gray-800 self-start mb-2">Skill Radar</h4>
              <div className="w-full max-w-[280px]">
                <canvas ref={radarCanvasRef}></canvas>
              </div>
           </div>

           <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4">Learning Progress Trend</h4>
              <canvas ref={trendCanvasRef} height="120"></canvas>
           </div>
        </div>
      </div>

      {/* FOOTER ASSESSMENT */}
      <div className="bg-green-50 rounded-[2rem] p-8 border-2 border-green-100 relative overflow-hidden">
         <Sparkles className="absolute top-4 right-4 text-green-200" size={64} />
         <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
            <Award className="text-green-500" /> Overall Learning Effectiveness
         </h3>
         {!analysis ? (
           <button 
             onClick={analyzeProgress}
             disabled={loading}
             className="bg-green-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-green-700 disabled:opacity-50 transition-all"
           >
             {loading ? <Loader2 className="animate-spin"/> : <Sparkles size={20}/>}
             Generate Personalized Report
           </button>
         ) : (
           <div className="text-green-900 font-medium italic animate-in fade-in slide-in-from-bottom duration-500">
              "{analysis}"
              <button onClick={() => setAnalysis(null)} className="block mt-4 text-xs font-bold underline opacity-50">Reset Analysis</button>
           </div>
         )}
      </div>
    </div>
  );
};

const ProgressRow: React.FC<{ label: string; score: number }> = ({ label, score }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center text-sm">
       <span className="font-bold text-gray-700 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> {label}
       </span>
       <span className="font-black text-green-600">High ({score}%)</span>
    </div>
    <div className="w-full bg-gray-100 rounded-full h-2">
       <div className="bg-green-500 h-full rounded-full transition-all duration-1000" style={{ width: `${score}%` }}></div>
    </div>
  </div>
);

export default ProgressSection;
