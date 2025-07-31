import { useState } from 'react';
import { QuizFlow } from '@/components/quiz/QuizFlow';
import { SalesPage } from '@/components/sales/SalesPage';
import { QuizProvider, useQuizContext } from '@/contexts/QuizContext';

const FunnelContent = () => {
  const [showSalesPage, setShowSalesPage] = useState(false);
  const { userData } = useQuizContext();

  const handleQuizComplete = () => {
    setShowSalesPage(true);
  };

  if (showSalesPage) {
    return <SalesPage userData={userData} />;
  }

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