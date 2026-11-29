export type MathLevel = 'Primaire' | 'Collège' | 'Lycée' | 'Supérieur';

export interface VariableDef {
  symbol: string;
  meaning: string;
}

export interface FormulaExample {
  statement: string;
  steps: string[];
  result: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconKey: string;
  levelRange: string;
  order: number;
  isCustom?: boolean;
}

export interface Formula {
  id: string;
  categoryId: string;
  title: string;
  latex: string;
  plainSearch: string;
  level: MathLevel;
  variables: VariableDef[];
  conditions: string;
  example: FormulaExample;
  isCustom?: boolean;
  createdAt?: number;
}

export interface QuizQuestion {
  id: string;
  categoryId: string;
  question: string;
  questionLatex?: string;
  options: string[];
  optionsAreLatex?: boolean;
  correctIndex: number;
  explanation: string;
  level: MathLevel;
  isCustom?: boolean;
}

export interface ExerciseItem {
  id: string;
  categoryId: string;
  title: string;
  level: MathLevel;
  statement: string;
  statementLatex?: string;
  hint: string;
  steps: string[];
  finalAnswer: string;
  isCustom?: boolean;
}

export interface UserProfile {
  name: string;
  schoolLevel: string;
  dailyGoal: number;
  updatedAt: number;
}

export interface UsageStats {
  totalViews: number;
  categoryViews: Record<string, number>;
  quizzesCompleted: number;
  bestChallengeScore: number;
  lastActiveAt: number;
}

export type AppTab =
  | 'accueil'
  | 'categories'
  | 'recherche'
  | 'exercices'
  | 'outils'
  | 'favoris'
  | 'profil';
