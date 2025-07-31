export interface QuizAnswer {
  id: string;
  text: string;
  emoji: string;
  value: number;
}

export interface QuizQuestion {
  id: string;
  title: string;
  type: 'choice' | 'name' | 'toggle';
  answers?: QuizAnswer[];
  placeholder?: string;
}

export interface UserData {
  name: string;
  answers: Record<string, any>;
  currentStep: number;
  completed: boolean;
}

export interface QuizResult {
  profile: string;
  successProbability: number;
  timeToResult: string;
  monthlyPotential: number;
  personalizedBenefits: string[];
}