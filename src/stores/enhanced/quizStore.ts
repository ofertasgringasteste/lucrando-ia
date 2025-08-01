// Enhanced quiz store using Zustand for state management

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuizAnswer {
  id: string;
  value: any;
  timestamp: Date;
}

export interface UserData {
  currentStep: number;
  answers: Record<string, any>;
  userName: string;
  startTime: Date;
  completionTime?: Date;
  isAnimating: boolean;
}

export interface UserProfile {
  type: 'ideal' | 'good' | 'potential';
  successProbability: number;
  recommendedPlan: string;
  personalizedBenefits: string[];
  timeToResult: string;
  monthlyPotential: number;
}

interface QuizStore {
  // State
  userData: UserData;
  userProfile: UserProfile | null;
  
  // Actions
  updateAnswer: (questionId: string, answer: any) => void;
  nextStep: () => void;
  prevStep: () => void;
  setAnimating: (isAnimating: boolean) => void;
  calculateResult: () => UserProfile;
  resetQuiz: () => void;
  markCompleted: () => void;
  
  // Getters
  getProgress: () => number;
  canProceed: () => boolean;
  getCurrentQuestion: () => string | null;
  getAnswerForCurrentStep: () => any;
  validateCurrentAnswer: () => { isValid: boolean; error?: string };
  getQuizDuration: () => number;
  
  // Personalization
  getPersonalizedContent: () => any;
  getPersonalizedQuestion: (step: number) => { title: string; subtitle?: string };
  getPersonalizedError: (field: string) => string;
}

const initialUserData: UserData = {
  currentStep: 0,
  answers: {},
  userName: '',
  startTime: new Date(),
  isAnimating: false,
};

export const useQuizStore = create<QuizStore>()(
  persist(
    (set, get) => ({
      userData: initialUserData,
      userProfile: null,

      updateAnswer: (questionId: string, answer: any) => {
        // Validate answer before storing
        if (!answer || (typeof answer === 'string' && answer.trim() === '')) {
          return;
        }

        set((state) => ({
          userData: {
            ...state.userData,
            answers: {
              ...state.userData.answers,
              [questionId]: answer,
            },
            // Store userName separately for easy access
            userName: questionId === 'name' ? answer.trim() : state.userData.userName,
          },
        }));
      },

      nextStep: () => {
        set((state) => ({
          userData: {
            ...state.userData,
            currentStep: state.userData.currentStep + 1,
          },
        }));
      },

      prevStep: () => {
        set((state) => ({
          userData: {
            ...state.userData,
            currentStep: Math.max(0, state.userData.currentStep - 1),
          },
        }));
      },

      setAnimating: (isAnimating: boolean) => {
        set((state) => ({
          userData: {
            ...state.userData,
            isAnimating,
          },
        }));
      },

      calculateResult: (): UserProfile => {
        const { answers } = get().userData;
        
        // Use PersonalizationEngine for more sophisticated calculation
        const { PersonalizationEngine } = require('@/utils/personalization');
        const engine = new PersonalizationEngine(answers);
        const personalizedContent = engine.generatePersonalizedContent();
        
        // Map personalized content to UserProfile
        const profile: UserProfile = {
          type: personalizedContent.profileType.toLowerCase() as 'ideal' | 'good' | 'potential',
          successProbability: personalizedContent.successProbability,
          recommendedPlan: personalizedContent.timeBasedPlan,
          personalizedBenefits: personalizedContent.primaryBenefits,
          timeToResult: personalizedContent.timeToResult,
          monthlyPotential: personalizedContent.monthlyPotential,
        };
        
        set({ userProfile: profile });
        return profile;
      },

      resetQuiz: () => {
        set({
          userData: { ...initialUserData, startTime: new Date() },
          userProfile: null,
        });
      },

      getProgress: (): number => {
        const totalSteps = 6; // 5 questions + results
        return (get().userData.currentStep / totalSteps) * 100;
      },

      canProceed: (): boolean => {
        const { currentStep, answers } = get().userData;
        
        // Define required questions for each step
        const requiredAnswers = [
          'name',
          'phone-usage',
          'ai-knowledge',
          'free-time',
          'motivation',
          'ready-to-act',
        ];
        
        if (currentStep === 0) return true; // Landing page
        if (currentStep > requiredAnswers.length) return true; // Results page
        
        const requiredAnswer = requiredAnswers[currentStep - 1];
        const answer = answers[requiredAnswer];
        
        // Special validation for name field
        if (requiredAnswer === 'name') {
          return !!(answer && typeof answer === 'string' && answer.trim().length >= 2);
        }
        
        // Special validation for ready-to-act (only allow 'yes')
        if (requiredAnswer === 'ready-to-act') {
          return answer === 'yes';
        }
        
        return !!answer;
      },

      // Additional helper methods
      getCurrentQuestion: () => {
        const { currentStep } = get().userData;
        const questions = [
          'name',
          'phone-usage', 
          'ai-knowledge',
          'free-time',
          'motivation',
          'ready-to-act'
        ];
        
        if (currentStep === 0 || currentStep > questions.length) return null;
        return questions[currentStep - 1];
      },

      getAnswerForCurrentStep: () => {
        const currentQuestion = get().getCurrentQuestion();
        if (!currentQuestion) return null;
        return get().userData.answers[currentQuestion];
      },

      validateCurrentAnswer: (): { isValid: boolean; error?: string } => {
        const currentQuestion = get().getCurrentQuestion();
        if (!currentQuestion) return { isValid: true };
        
        const answer = get().userData.answers[currentQuestion];
        
        switch (currentQuestion) {
          case 'name':
            if (!answer || typeof answer !== 'string') {
              return { isValid: false, error: 'Por favor, ingresa tu nombre' };
            }
            if (answer.trim().length < 2) {
              return { isValid: false, error: 'El nombre debe tener al menos 2 caracteres' };
            }
            if (answer.trim().length > 50) {
              return { isValid: false, error: 'El nombre es demasiado largo' };
            }
            return { isValid: true };
            
          case 'ready-to-act':
            if (answer !== 'yes') {
              return { 
                isValid: false, 
                error: 'Debes estar lista para actuar HOY para continuar' 
              };
            }
            return { isValid: true };
            
          default:
            return { isValid: !!answer };
        }
      },

      getQuizDuration: (): number => {
        const { startTime, completionTime } = get().userData;
        const endTime = completionTime || new Date();
        return Math.round((endTime.getTime() - startTime.getTime()) / 1000);
      },

      markCompleted: () => {
        set((state) => ({
          userData: {
            ...state.userData,
            completionTime: new Date(),
          },
        }));
      },

      getPersonalizedContent: () => {
        const { answers } = get().userData;
        const { PersonalizationEngine } = require('@/utils/personalization');
        const engine = new PersonalizationEngine(answers);
        return engine.generatePersonalizedContent();
      },

      getPersonalizedQuestion: (step: number) => {
        const { answers } = get().userData;
        const { PersonalizationEngine } = require('@/utils/personalization');
        const engine = new PersonalizationEngine(answers);
        return engine.getNextQuestionPersonalization(step);
      },

      getPersonalizedError: (field: string) => {
        const { answers } = get().userData;
        const { PersonalizationEngine } = require('@/utils/personalization');
        const engine = new PersonalizationEngine(answers);
        return engine.getPersonalizedErrorMessage(field);
      },
    }),
    {
      name: 'latina-quiz-storage',
      partialize: (state) => ({
        userData: state.userData,
        userProfile: state.userProfile,
      }),
    }
  )
);