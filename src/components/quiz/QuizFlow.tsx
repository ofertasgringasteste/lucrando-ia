import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { useQuizContext } from '@/contexts/QuizContext';
import { quizQuestions } from '@/data/quizQuestions';
import { ProgressBar } from '@/components/ProgressBar';
import { trackingEvents } from '@/utils/tracking';

import { QuestionCard } from './QuestionCard';
import { getUserName } from '@/hooks/useLocalStorage';
import { usePerformance } from '@/hooks/usePerformance';
import { motion } from 'framer-motion';

// Lazy load heavy components
const ResultScreen = lazy(() => import('./ResultScreen').then(module => ({ default: module.ResultScreen })));
const AIAnalysisPopup = lazy(() => import('./AIAnalysisPopup').then(module => ({ default: module.AIAnalysisPopup })));

interface QuizFlowProps {
  onComplete: () => void;
}

// Loading component for lazy loaded components
const LoadingSpinner = () => (
  <div className="min-h-screen bg-black flex items-center justify-center">
    <div className="text-green-400 text-center space-y-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full mx-auto"
      />
      <div className="mono text-sm">[CARGANDO...]</div>
    </div>
  </div>
);

export const QuizFlow = ({ onComplete }: QuizFlowProps) => {
  const [started, setStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const { userData, nextStep, prevStep, setAnswer, calculateResult } = useQuizContext();

  const { 
    isMobile, 
    shouldReduceAnimations, 
    getMatrixParticleCount 
  } = usePerformance();

  // Memoize particle count for better performance
  const matrixParticleCount = useMemo(() => 
    Math.floor(getMatrixParticleCount() * 0.5), // Reduced particles in quiz
    [getMatrixParticleCount]
  );

  // Get user name from localStorage on mount
  useEffect(() => {
    const savedName = getUserName();
    setUserName(savedName);
    if (savedName && !userData.answers.userName) {
      setAnswer('userName', savedName);
    }
  }, [setAnswer, userData.answers.userName]);

  const handleStart = () => {
    setStarted(true);
    nextStep();
  };

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswer(questionId, answer);
  };

  const handleNext = () => {
    // Show AI Analysis popup between questions 2 and 3
    if (userData.currentStep === 2) {
      setShowAIAnalysis(true);
      return;
    }

    if (userData.currentStep < quizQuestions.length) {
      nextStep();
    } else {
      nextStep();
    }
  };

  const handleAIAnalysisComplete = () => {
    setShowAIAnalysis(false);
    nextStep();
  };

  const handleBack = () => {
    if (userData.currentStep > 1) {
      prevStep();
    }
  };

  // Auto-start quiz (removed WelcomeScreen)
  useEffect(() => {
    if (!started && userData.currentStep === 0) {
      setStarted(true);
      // Use setTimeout to avoid potential timing issues
      setTimeout(() => {
        nextStep();
      }, 100);
    }
  }, [started, nextStep]); // Added nextStep dependency

  // Show AI Analysis popup
  if (showAIAnalysis) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <AIAnalysisPopup 
          userName={userName}
          onComplete={handleAIAnalysisComplete}
        />
      </Suspense>
    );
  }

  // Show results screen
  if (userData.currentStep > quizQuestions.length) {
    const result = calculateResult();
    
    // Track quiz completion (moved to ResultScreen component)
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <ResultScreen 
          result={result}
          userName={userName}
          onViewGuide={onComplete}
        />
      </Suspense>
    );
  }

  // Show current question
  const questionIndex = userData.currentStep - 1;
  const currentQuestion = quizQuestions[questionIndex];
  
  // Safety checks
  if (!started || questionIndex < 0 || questionIndex >= quizQuestions.length || !currentQuestion) {
    return <LoadingSpinner />;
  }
  
  const currentAnswer = userData.answers[currentQuestion.id];

  // Replace [NOME] placeholder with actual user name
  const questionWithName = {
    ...currentQuestion,
    title: currentQuestion.title.replace(/\[NOME\]/g, userName)
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Subtle Matrix Background */}
      <div className="absolute inset-0 opacity-20">
        {!shouldReduceAnimations && [...Array(matrixParticleCount)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute text-green-400 mono text-xs pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20,
            }}
            animate={{
              y: [0, window.innerHeight + 40],
              opacity: [0, 0.4, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "linear"
            }}
          >
            {Math.random().toString(2).substr(2, 5)}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col px-6">
        {/* Header with Progress */}
        <div className="container-clean pt-8 pb-4">
          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="matrix-card p-4">
              <div className="flex items-center space-x-3 mb-3">
                <motion.div
                  animate={shouldReduceAnimations ? {} : { 
                    rotate: [0, 360] 
                  }}
                  transition={shouldReduceAnimations ? {} : { duration: 4, repeat: Infinity, ease: "linear" }}
                  className="text-green-400"
                >
                  🔍
                </motion.div>
                <span className="text-green-400 mono text-sm">
                  [ANALIZANDO PERFIL...]
                </span>
              </div>
              
              <ProgressBar 
                currentStep={userData.currentStep} 
                totalSteps={quizQuestions.length} 
              />
              
              <div className="mt-3 flex justify-between text-xs mono">
                <span className="text-green-300">
                  Progreso: {Math.round((userData.currentStep / quizQuestions.length) * 100)}%
                </span>
                <span className="text-green-400">
                  {userData.currentStep}/{quizQuestions.length}
                </span>
              </div>
            </div>
          </motion.div>
          
          {userData.currentStep > 1 && (
            <motion.button
              onClick={handleBack}
              whileHover={shouldReduceAnimations ? {} : { scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mb-4 flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors matrix-card px-4 py-2 mono text-sm touch-target"
            >
              <span>←</span>
              <span>Volver</span>
            </motion.button>
          )}
        </div>

        {/* Question Content */}
        <div className="flex-1 flex items-center justify-center">
          <QuestionCard
            question={questionWithName}
            answer={currentAnswer}
            userName={userName}
            onAnswer={(answer) => handleAnswer(currentQuestion.id, answer)}
            onNext={handleNext}
          />
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-6 pb-6"
        >
          <div className="matrix-card p-3">
            <div className="flex items-center justify-center space-x-2 text-green-400 text-xs mono">
              <motion.div
                animate={shouldReduceAnimations ? {} : { opacity: [0.5, 1, 0.5] }}
                transition={shouldReduceAnimations ? {} : { duration: 2, repeat: Infinity }}
                className="w-1 h-1 bg-green-400 rounded-full"
              />
              <span>[STATUS: Conexión SSL activa]</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};