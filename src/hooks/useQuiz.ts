import { useState } from 'react';
import { UserData, QuizResult } from '@/types/quiz';
import { quizQuestions } from '@/data/quizQuestions';
import { getUserName } from '@/hooks/useLocalStorage';

export const useQuiz = () => {
  const [userData, setUserData] = useState<UserData>(() => {
    const savedName = getUserName();
    return {
      name: savedName,
      answers: savedName ? { userName: savedName } : {},
      currentStep: 0,
      completed: false
    };
  });

  const updateUserData = (updates: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    setUserData(prev => ({
      ...prev,
      currentStep: prev.currentStep + 1
    }));
  };

  const prevStep = () => {
    setUserData(prev => ({
      ...prev,
      currentStep: Math.max(0, prev.currentStep - 1)
    }));
  };

  const setAnswer = (questionId: string, answer: any) => {
    setUserData(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answer
      }
    }));
  };

  const calculateResult = (): QuizResult => {
    const answers = userData.answers;
    const userName = getUserName();
    
    // Calculate success probability based on answers
    let score = 0;
    let maxScore = 0;

    quizQuestions.forEach(question => {
      if (question.answers) {
        const userAnswer = answers[question.id];
        const selectedAnswer = question.answers.find(a => a.id === userAnswer);
        if (selectedAnswer) {
          score += selectedAnswer.value;
        }
        maxScore += Math.max(...question.answers.map(a => a.value));
      }
    });

    // Always ensure high success probability (75-95%)
    const baseProbability = Math.round((score / maxScore) * 100);
    const successProbability = Math.max(75, Math.min(95, baseProbability + 20));
    
    // Determine profile based on answers - always positive
    let profile = 'CANDIDATA PROMETEDORA ⚡';
    if (successProbability >= 90) {
      profile = 'EMPRENDEDORA ÉLITE 🚀';
    } else if (successProbability >= 80) {
      profile = 'TALENTO EXCEPCIONAL 💎';
    }

    // Calculate time to result based on free time - always fast results
    const freeTime = answers['free-time'];
    let timeToResult = '3-7 días';
    if (freeTime === 'lots') {
      timeToResult = '24-48h';
    } else if (freeTime === 'some') {
      timeToResult = '1-3 días';
    }

    // Calculate monthly potential - always high values
    const readiness = answers['ready-to-act'];
    let monthlyPotential = 4500; // Minimum $4.5k
    if (readiness === 'yes') {
      monthlyPotential = 7500; // $7.5k for motivated users
    } else if (readiness === 'maybe') {
      monthlyPotential = 6000; // $6k for maybe users
    }

    // Generate personalized benefits
    const personalizedBenefits = [];
    
    if (freeTime === 'little') {
      personalizedBenefits.push('Método Express: 30 minutos diarios');
    } else if (freeTime === 'some') {
      personalizedBenefits.push('Plan Balanceado: 1-2 horas diarias');
    } else {
      personalizedBenefits.push('Plan Intensivo: Máximo aprovechamiento');
    }

    const aiKnowledge = answers['ai-knowledge'];
    if (aiKnowledge === 'curious') {
      personalizedBenefits.push('Módulo básico incluido gratis');
    } else if (aiKnowledge === 'some') {
      personalizedBenefits.push('Nivel intermedio adaptado');
    } else {
      personalizedBenefits.push('Estrategias avanzadas desbloqueadas');
    }

    const motivation = answers['motivation'];
    if (motivation === 'family-help' || motivation === 'family-more') {
      personalizedBenefits.push('Estrategias para madres ocupadas');
    } else if (motivation === 'travel') {
      personalizedBenefits.push('Plan de ingresos para viajes');
    } else if (motivation === 'debts') {
      personalizedBenefits.push('Estrategia acelerada anti-deudas');
    }

    return {
      profile,
      successProbability,
      timeToResult,
      monthlyPotential,
      personalizedBenefits
    };
  };

  return {
    userData,
    updateUserData,
    nextStep,
    prevStep,
    setAnswer,
    calculateResult
  };
};