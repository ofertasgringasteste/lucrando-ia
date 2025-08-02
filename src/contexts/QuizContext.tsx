import { createContext, useContext, ReactNode } from 'react';
import { useQuiz } from '@/hooks/useQuiz';
import { UserData, QuizResult, QuizQuestion } from '@/types/quiz';
import { quizQuestions } from '@/data/quizQuestions';

interface QuizContextType {
  userData: UserData;
  updateUserData: (updates: Partial<UserData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setAnswer: (questionId: string, answer: any) => void;
  calculateResult: () => QuizResult;
  getFilteredQuestions: () => QuizQuestion[];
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

  // Get filtered questions based on AI knowledge response
  const getFilteredQuestions = (): QuizQuestion[] => {
    const aiKnowledge = quizData.userData.answers['ai-knowledge'];
    if (!aiKnowledge) {
      // Return questions up to ai-knowledge + insights
      return quizQuestions.filter(q => {
        const index = quizQuestions.indexOf(q);
        const aiKnowledgeIndex = quizQuestions.findIndex(q => q.id === 'ai-knowledge');
        const insightIndex = quizQuestions.findIndex(q => q.id === 'others-earning');
        return index <= insightIndex;
      });
    }
    
    const isBeginnerPath = ['nada', 'he-oido'].includes(aiKnowledge);
    
    return quizQuestions.filter(q => {
      // Always include questions without targetAudience
      if (!q.targetAudience) return true;
      
      // Include beginner questions if beginner path
      if (isBeginnerPath && q.targetAudience === 'beginners') return true;
      
      // Include expert questions if expert path  
      if (!isBeginnerPath && q.targetAudience === 'experts') return true;
      
      // Exclude other targetAudience questions
      return false;
    });
  };
  
  return (
    <QuizContext.Provider value={{
      ...quizData,
      getFilteredQuestions
    }}>
      {children}
    </QuizContext.Provider>
  );
};