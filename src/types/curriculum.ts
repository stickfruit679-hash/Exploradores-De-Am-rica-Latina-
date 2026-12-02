export type ActivityType =
  | 'choice'
  | 'true_false'
  | 'classify'
  | 'fill_blank'
  | 'match'
  | 'map_select';

export interface ExploreCard {
  id: string;
  title: string;
  summary: string;
  example: string;
  image?: string;
  visualType?: 'society' | 'resources' | 'reliefs' | 'economy' | 'hydro' | 'climate' | 'biomes';
  accentColor: 'emerald' | 'sky' | 'amber';
}

export interface ChoiceActivity {
  id: string;
  type: 'choice';
  prompt: string;
  image?: string;
  imageCaption?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TrueFalseActivity {
  id: string;
  type: 'true_false';
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface ClassifyItem {
  id: string;
  label: string;
  categoryId: string;
  hint?: string;
}

export interface ClassifyCategory {
  id: string;
  label: string;
  description: string;
  color: 'emerald' | 'sky' | 'amber' | 'teal';
}

export interface ClassifyActivity {
  id: string;
  type: 'classify';
  prompt: string;
  categories: ClassifyCategory[];
  items: ClassifyItem[];
  explanation: string;
}

export interface FillBlankActivity {
  id: string;
  type: 'fill_blank';
  prompt: string;
  /** Use ___ for each blank placeholder in sequence */
  sentenceParts: string[];
  correctWords: string[];
  distractorWords: string[];
  explanation: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchActivity {
  id: string;
  type: 'match';
  prompt: string;
  pairs: MatchPair[];
  explanation: string;
}

export interface MapRegionTarget {
  id: string;
  label: string;
  x: number;
  y: number;
  category: 'relief' | 'basin' | 'river';
}

export interface MapSelectActivity {
  id: string;
  type: 'map_select';
  prompt: string;
  mapMode: 'reliefs' | 'hydro';
  targetId: string;
  regions: MapRegionTarget[];
  explanation: string;
}

export type LevelActivity =
  | ChoiceActivity
  | TrueFalseActivity
  | ClassifyActivity
  | FillBlankActivity
  | MatchActivity
  | MapSelectActivity;

export interface LevelData {
  id: number;
  title: string;
  subtitle: string;
  themeColor: 'emerald' | 'sky' | 'amber';
  coverImage?: string;
  exploreCards: ExploreCard[];
  activities: LevelActivity[];
}

export interface WhoAmIQuestion {
  id: string;
  topic: string;
  clues: [string, string, string];
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BlitzItem {
  id: string;
  label: string;
  categoryId: 'permanente' | 'renovable' | 'no_renovable' | 'potencial';
  explanation: string;
}

export interface ChallengeQuestion {
  id: string;
  levelId: number;
  levelTitle: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LevelProgressRecord {
  completed: boolean;
  bestScore: number;
  bestCorrect: number;
  totalQuestions: number;
  lastCorrect: number;
  attempts: number;
}

export interface StudentProgress {
  levels: Record<number, LevelProgressRecord>;
  games: {
    whoAmIBest: number;
    blitzBest: number;
    challengeBest: number;
    challengeBestPct: number;
  };
  soundEnabled: boolean;
}
