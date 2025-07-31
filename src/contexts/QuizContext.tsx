import { createContext, useContext, ReactNode } from 'react';
import { useQuiz } from '@/hooks/useQuiz';
import { UserData, QuizResult } from '@/types/quiz';

interface QuizContextType {
  userData: UserData;
  updateUserData: (updates: Partial<UserData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setAnswer: (questionId: string, answer: any) => void;
  calculateResult: () => QuizResult;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuizContext = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuizContext must be used within a QuizProvider');
  }
  return context;
};

interface QuizProviderProps {
  children: ReactNode;
}

export const QuizProvider = ({ children }: QuizProviderProps) => {
  const quizData = useQuiz();
  
  return (
    <QuizContext.Provider value={quizData}>
      {children}
    </QuizContext.Provider>
  );
};