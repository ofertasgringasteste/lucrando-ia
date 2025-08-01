// Enhanced quiz hook with additional utilities

import { useQuizStore } from '@/stores/enhanced/quizStore';
import { useCallback, useEffect } from 'react';

export const useEnhancedQuiz = () => {
  const store = useQuizStore();

  // Auto-save progress
  useEffect(() => {
    const interval = setInterval(() => {
      // Auto-save is handled by Zustand persist middleware
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced navigation with validation
  const navigateNext = useCallback(() => {
    const validation = store.validateCurrentAnswer();
    
    if (!validation.isValid) {
      return { success: false, error: validation.error };
    }

    if (store.canProceed()) {
      store.nextStep();
      return { success: true };
    }

    return { success: false, error: 'No puedes continuar sin responder' };
  }, [store]);

  // Safe answer update with validation
  const updateAnswerSafely = useCallback((questionId: string, answer: any) => {
    try {
      store.updateAnswer(questionId, answer);
      return { success: true };
    } catch (error) {
      console.error('Error updating answer:', error);
      return { success: false, error: 'Error al guardar la respuesta' };
    }
  }, [store]);

  // Get personalized content based on current answers
  const getPersonalizedContent = useCallback(() => {
    const { answers, userName } = store.userData;
    
    return {
      greeting: userName ? `¡Hola ${userName}!` : '¡Hola!',
      timeBasedMessage: answers['free-time'] === 'little' 
        ? 'perfecto para personas ocupadas como tú'
        : 'ideal para maximizar tus resultados',
      motivationMessage: answers['motivation'] === 'family-help' || answers['motivation'] === 'family-more'
        ? 'especialmente diseñado para madres emprendedoras'
        : 'adaptado a tus objetivos personales'
    };
  }, [store.userData]);

  // Check if quiz is complete
  const isQuizComplete = useCallback(() => {
    return store.userData.currentStep > 6; // 6 questions + results
  }, [store.userData.currentStep]);

  // Get quiz statistics
  const getQuizStats = useCallback(() => {
    const totalQuestions = 6;
    const answeredQuestions = Object.keys(store.userData.answers).length;
    const completionPercentage = (answeredQuestions / totalQuestions) * 100;
    
    return {
      totalQuestions,
      answeredQuestions,
      completionPercentage,
      duration: store.getQuizDuration(),
      isComplete: isQuizComplete()
    };
  }, [store, isQuizComplete]);

  return {
    // Store state and actions
    ...store,
    
    // Enhanced methods
    navigateNext,
    updateAnswerSafely,
    getPersonalizedContent,
    isQuizComplete,
    getQuizStats,
    
    // Computed values
    currentQuestion: store.getCurrentQuestion(),
    currentAnswer: store.getAnswerForCurrentStep(),
    validation: store.validateCurrentAnswer(),
    progress: store.getProgress(),
    canProceed: store.canProceed(),
  };
};