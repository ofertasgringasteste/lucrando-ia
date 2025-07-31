import { useState } from 'react';
import { useQuizContext } from '@/contexts/QuizContext';
import { quizQuestions } from '@/data/quizQuestions';
import { ProgressBar } from '@/components/ProgressBar';
import { WelcomeScreen } from './WelcomeScreen';
import { QuestionCard } from './QuestionCard';
import { ResultScreen } from './ResultScreen';

interface QuizFlowProps {
  onComplete: () => void;
}

export const QuizFlow = ({ onComplete }: QuizFlowProps) => {
  const [started, setStarted] = useState(false);
  const { userData, nextStep, prevStep, setAnswer, calculateResult } = useQuizContext();

  const handleStart = () => {
    setStarted(true);
    nextStep(); // Move to first question
  };

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswer(questionId, answer);
    
    // Store name separately for easy access
    if (questionId === 'name') {
      setAnswer('userName', answer);
    }
  };

  const handleNext = () => {
    if (userData.currentStep < quizQuestions.length) {
      nextStep();
    } else {
      // Quiz completed, show results
      nextStep();
    }
  };

  const handleBack = () => {
    if (userData.currentStep > 1) {
      prevStep();
    }
  };

  if (!started) {
    return <WelcomeScreen onStart={handleStart} />;
  }

  // Show results screen
  if (userData.currentStep > quizQuestions.length) {
    const result = calculateResult();
    return (
      <ResultScreen 
        result={result}
        userName={userData.answers.userName || ''}
        onViewGuide={onComplete}
      />
    );
  }

  // Show current question
  const currentQuestion = quizQuestions[userData.currentStep - 1];
  const currentAnswer = userData.answers[currentQuestion.id];

  return (
    <div className="min-h-screen flex flex-col p-6 bg-gradient-to-br from-background to-muted/20">
      {/* Header with Progress */}
      <div className="max-w-md mx-auto w-full pt-8 pb-4">
        <ProgressBar 
          currentStep={userData.currentStep} 
          totalSteps={quizQuestions.length} 
        />
        
        {userData.currentStep > 1 && (
          <button
            onClick={handleBack}
            className="mb-4 flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>←</span>
            <span>Volver</span>
          </button>
        )}
      </div>

      {/* Question Content */}
      <div className="flex-1 flex items-center justify-center">
        <QuestionCard
          question={currentQuestion}
          answer={currentAnswer}
          userName={userData.answers.userName || ''}
          onAnswer={(answer) => handleAnswer(currentQuestion.id, answer)}
          onNext={handleNext}
        />
      </div>
    </div>
  );
};