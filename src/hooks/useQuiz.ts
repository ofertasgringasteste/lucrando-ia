import { useState, useCallback } from 'react';
import { UserData, QuizResult } from '@/types/quiz';

const initialUserData: UserData = {
  name: '',
  answers: {},
  currentStep: 0,
  completed: false,
};

export const useQuiz = () => {
  const [userData, setUserData] = useState<UserData>(initialUserData);

  const updateUserData = useCallback((updates: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...updates }));
  }, []);

  const nextStep = useCallback(() => {
    setUserData(prev => ({ 
      ...prev, 
      currentStep: Math.min(prev.currentStep + 1, 6) 
    }));
  }, []);

  const prevStep = useCallback(() => {
    setUserData(prev => ({ 
      ...prev, 
      currentStep: Math.max(prev.currentStep - 1, 0) 
    }));
  }, []);

  const setAnswer = useCallback((questionId: string, answer: any) => {
    setUserData(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answer }
    }));
  }, []);

  const calculateResult = useCallback((): QuizResult => {
    const { answers } = userData;
    
    // Simple scoring based on answers
    let score = 0;
    if (answers.phoneUsage === 'high') score += 3;
    if (answers.phoneUsage === 'medium') score += 2;
    if (answers.aiKnowledge === 'curious') score += 3;
    if (answers.aiKnowledge === 'some') score += 2;
    if (answers.freeTime === 'lots') score += 3;
    if (answers.freeTime === 'some') score += 2;
    if (answers.readyToAct === 'yes') score += 4;
    if (answers.readyToAct === 'maybe') score += 2;

    const successProbability = Math.min(85 + score * 2, 98);
    
    const benefits = [
      'Método paso a paso adaptado a tu perfil',
      'Herramientas IA ya configuradas para ti',
      'Soporte en español 24/7',
      'Garantía de 30 días',
      'Bonus: Plantillas listas para usar'
    ];

    return {
      profile: 'IDEAL',
      successProbability,
      timeToResult: '24-48h',
      monthlyPotential: 6000,
      personalizedBenefits: benefits
    };
  }, [userData]);

  return {
    userData,
    updateUserData,
    nextStep,
    prevStep,
    setAnswer,
    calculateResult,
  };
};