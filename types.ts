
export type SectionId = 'home' | 'english' | 'math' | 'gk' | 'rhymes' | 'drawing' | 'progress';

export interface StudentStats {
  stars: number;
  coins: number;
  level: number;
  activitiesCompleted: number;
  correctAnswers: number;
  totalAttempts: number;
  timeSpentMinutes: number;
  confidenceScore: number; // 0-100
  motivationScore: number; // 0-100
  lastSessionDate: string;
  completedSteps: string[]; // Track specific IDs like 'alphabet-A', 'alphabet-B'
}

export interface Activity {
  id: string;
  title: string;
  type: 'match' | 'count' | 'quiz' | 'identify' | 'draw' | 'parade';
  category: SectionId;
}

export interface LetterInfo {
  letter: string;
  small: string;
  examples: { word: string; icon: string }[];
  color: string;
  id: string;
}
