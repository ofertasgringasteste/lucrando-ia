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
const CreatingPlanScreen = lazy(() => import('./CreatingPlanScreen'));
const TimerTestimonialsScreen = lazy(() => import('./TimerTestimonialsScreen'));
const MultiResultScreen = lazy(() => import('./MultiResultScreen'));

interface QuizFlowProps {
  onComplete: () => void;
}

// Loading component for lazy loaded components
const LoadingSpinner = () => (
  <div className="min-h-screen bg-black flex items-center justify-center">
    <div className="text-emerald-400 text-center space-y-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full mx-auto"
      />
      <div className="mono text-sm">[CARGANDO...]</div>
    </div>
  </div>
);

export const QuizFlow = ({ onComplete }: QuizFlowProps) => {
  const [started, setStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [showCreatingPlan, setShowCreatingPlan] = useState(false);
  const [showTimerTestimonials, setShowTimerTestimonials] = useState(false);
  const [showMultiResult, setShowMultiResult] = useState(false);
  const { userData, nextStep, setAnswer, calculateResult, getFilteredQuestions } = useQuizContext();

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

  const filteredQuestions = getFilteredQuestions();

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

  // Show intermediate screens and results
  if (userData.currentStep > filteredQuestions.length) {
    if (showCreatingPlan) {
      return (
        <Suspense fallback={<LoadingSpinner />}>
          <CreatingPlanScreen 
            userName={userName}
            onComplete={() => {
              setShowCreatingPlan(false);
              setShowTimerTestimonials(true);
            }}
          />
        </Suspense>
      );
    }

    if (showTimerTestimonials) {
      return (
        <Suspense fallback={<LoadingSpinner />}>
          <TimerTestimonialsScreen 
            onComplete={() => {
              setShowTimerTestimonials(false);
              setShowMultiResult(true);
            }}
          />
        </Suspense>
      );
    }

    if (showMultiResult) {
      const result = calculateResult();
      return (
        <Suspense fallback={<LoadingSpinner />}>
          <MultiResultScreen 
            result={result}
            userName={userName}
            onComplete={onComplete}
          />
        </Suspense>
      );
    }

    // Start the intermediate flow
    if (!showCreatingPlan && !showTimerTestimonials && !showMultiResult) {
      setShowCreatingPlan(true);
      return <LoadingSpinner />;
    }
  }

  const questionIndex = userData.currentStep - 1;
  const currentQuestion = filteredQuestions[questionIndex];
  
  // Safety checks
  if (!started || questionIndex < 0 || questionIndex >= filteredQuestions.length || !currentQuestion) {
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
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-emerald-500/5"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col px-6">
        {/* Header with Progress */}
        <div className="container-clean pt-8 pb-4">
          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <ProgressBar 
              currentStep={userData.currentStep} 
              totalSteps={filteredQuestions.length} 
            />
          </motion.div>
          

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
          className="text-center mt-8 pb-8"
        >
          <div className="flex items-center justify-center space-x-2 text-emerald-400/60 text-sm">
            <span>🔒</span>
            <span>Información 100% segura</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};