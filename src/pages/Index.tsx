import { useState, useEffect } from 'react';
import { QuizFlow } from '@/components/quiz/QuizFlow';
import { SalesPage } from '@/components/sales/SalesPage';
import { InteractiveLanding } from '@/components/interactive/InteractiveLanding';
import { QuizProvider, useQuizContext } from '@/contexts/QuizContext';
import { getUserName } from '@/hooks/useLocalStorage';

const FunnelContent = () => {
  const [currentStep, setCurrentStep] = useState<'landing' | 'quiz' | 'sales'>('landing');
  const { userData } = useQuizContext();

  // Check if user already has a name in localStorage
  useEffect(() => {
    const savedName = getUserName();
    if (savedName) {
      setCurrentStep('quiz'); // Skip landing if name exists
    }
  }, []);

  const handleStartQuiz = () => {
    setCurrentStep('quiz');
  };

  const handleQuizComplete = () => {
    setCurrentStep('sales');
  };

  // Landing Page
  if (currentStep === 'landing') {
    return <InteractiveLanding onStartQuiz={handleStartQuiz} />;
  }

  // Sales Page
  if (currentStep === 'sales') {
    return <SalesPage userData={userData} />;
  }

  // Quiz Flow (default)
  return <QuizFlow onComplete={handleQuizComplete} />;
};

const Index = () => {
  return (
    <QuizProvider>
      <FunnelContent />
    </QuizProvider>
  );
};

export default Index;