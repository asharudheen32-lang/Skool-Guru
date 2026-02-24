
import React, { createContext, useContext, useState, useEffect } from 'react';
import { StudentStats } from './types';
import confetti from 'canvas-confetti';

interface StatsContextType {
  stats: StudentStats;
  addStars: (amount: number) => void;
  addCoins: (amount: number) => void;
  recordAttempt: (isCorrect: boolean, timeTakenSeconds?: number) => void;
  completeStep: (stepId: string) => void;
  resetStats: () => void;
}

const defaultStats: StudentStats = {
  stars: 0,
  coins: 0,
  level: 1,
  activitiesCompleted: 0,
  correctAnswers: 0,
  totalAttempts: 0,
  timeSpentMinutes: 0,
  confidenceScore: 50,
  motivationScore: 70,
  lastSessionDate: new Date().toISOString(),
  completedSteps: [],
};

const StatsContext = createContext<StatsContextType | undefined>(undefined);

export const StatsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<StudentStats>(() => {
    const saved = localStorage.getItem('kidzmate_stats');
    return saved ? JSON.parse(saved) : defaultStats;
  });

  useEffect(() => {
    localStorage.setItem('kidzmate_stats', JSON.stringify(stats));
  }, [stats]);

  const addStars = (amount: number) => {
    setStats(prev => {
      const newStars = prev.stars + amount;
      const newLevel = Math.floor(newStars / 100) + 1;
      
      if (newLevel > prev.level) {
        confetti({
          particleCount: 200,
          spread: 120,
          origin: { y: 0.5 },
          colors: ['#3b82f6', '#8b5cf6', '#ec4899']
        });
        const msg = new SpeechSynthesisUtterance("Amazing! You leveled up!");
        msg.pitch = 1.5;
        window.speechSynthesis.speak(msg);
      }

      return {
        ...prev,
        stars: newStars,
        level: newLevel,
        activitiesCompleted: prev.activitiesCompleted + 1,
        motivationScore: Math.min(100, prev.motivationScore + 2),
      };
    });
  };

  const addCoins = (amount: number) => {
    setStats(prev => ({
      ...prev,
      coins: prev.coins + amount
    }));
    
    // Play a "coin" sound effect using speech synthesis or simple browser alert style feedback
    const utterance = new SpeechSynthesisUtterance(`You earned ${amount} coins!`);
    utterance.pitch = 1.4;
    utterance.rate = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  const completeStep = (stepId: string) => {
    setStats(prev => ({
      ...prev,
      completedSteps: prev.completedSteps.includes(stepId) 
        ? prev.completedSteps 
        : [...prev.completedSteps, stepId]
    }));
  };

  const recordAttempt = (isCorrect: boolean, timeTakenSeconds: number = 5) => {
    setStats(prev => {
      const newTotal = prev.totalAttempts + 1;
      const newCorrect = prev.correctAnswers + (isCorrect ? 1 : 0);
      
      const speedBonus = Math.max(0, 20 - timeTakenSeconds);
      const newConfidence = isCorrect ? Math.min(100, prev.confidenceScore + 2 + speedBonus) : Math.max(0, prev.confidenceScore - 5);

      return {
        ...prev,
        totalAttempts: newTotal,
        correctAnswers: newCorrect,
        confidenceScore: newConfidence,
        timeSpentMinutes: prev.timeSpentMinutes + (timeTakenSeconds / 60),
      };
    });
  };

  const resetStats = () => setStats(defaultStats);

  return (
    <StatsContext.Provider value={{ stats, addStars, addCoins, recordAttempt, completeStep, resetStats }}>
      {children}
    </StatsContext.Provider>
  );
};

export const useStats = () => {
  const context = useContext(StatsContext);
  if (!context) throw new Error('useStats must be used within a StatsProvider');
  return context;
};
