export type TierId = 'master' | 'good' | 'grow' | 'caution' | 'reset';

export type SleepTypeId =
  | 'owl'
  | 'bed-phone'
  | 'weekend-binge'
  | 'worried-sheep'
  | 'caffeine'
  | 'irregular'
  | 'balanced';

export type AppView =
  | 'landing'
  | 'quiz'
  | 'loading'
  | 'result'
  | 'sleepType'
  | 'promo'
  | 'wellness';

export interface QuestionOption {
  num: string;
  text: string;
  score: number;
}

export interface SleepQuestion {
  id: string;
  shortName: string;
  category: string;
  prompt: string;
  options: QuestionOption[];
}

export interface ScoreTier {
  id: TierId;
  min: number;
  max: number;
  level: string;
  name: string;
  badge: string;
  description: string;
  characterName: string;
  image: string;
}

export interface SleepTypeInfo {
  id: SleepTypeId;
  name: string;
  image: string;
  feature: string;
  tip: string;
  habits: [string, string, string];
}

export interface BreakdownItem {
  id: string;
  shortName: string;
  score: number;
  maxScore: number;
  isWeakest: boolean;
  isFull: boolean;
}

export interface SleepResult {
  total: number;
  scores: number[];
  tier: ScoreTier;
  sleepType: SleepTypeInfo;
  recommendedTypeId: SleepTypeId;
  breakdown: BreakdownItem[];
}
