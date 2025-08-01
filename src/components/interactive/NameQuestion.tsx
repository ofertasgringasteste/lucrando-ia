import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedInput, AnimatedButton } from '@/components/animations';
import { InteractiveQuestionCard } from './InteractiveQuestionCard';

interface NameQuestionProps {
  onAnswer: (name: string) => void;
  onNext: () => void;
  initialValue?: string;
}

export const NameQuestion = ({ onAnswer, onNext, initialValue = '' }: NameQuestionProps) => {
  const [name, setName] = useState(initialValue);
  const [error, setError] = useState('');

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setName(value);
    setError('');
    
    if (value.trim().length >= 2) {
      onAnswer(value.trim());
    }
  };

  const handleNext = () => {
    if (name.trim().length < 2) {
      setError('Por favor, ingresa tu nombre (mínimo 2 caracteres)');
      return;
    }
    
    onAnswer(name.trim());
    onNext();
  };

  const canProceed = name.trim().length >= 2;

  return (
    <InteractiveQuestionCard
      title="Primero, ¿cómo te llamas?"
      subtitle="Personalizar tu experiencia es importante para nosotros"
      step={1}
      totalSteps={6}
    >
      <div className="space-y-6">
        <AnimatedInput
          type="text"
          placeholder="Escribe tu nombre aquí..."
          value={name}
          onChange={handleNameChange}
          error={error}
          success={canProceed}
          maxLength={50}
          showCharCount={true}
          className="text-xl"
          hapticFeedback={true}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: canProceed ? 1 : 0.5, 
            y: 0 
          }}
          transition={{ duration: 0.3 }}
        >
          <AnimatedButton
            onClick={handleNext}
            disabled={!canProceed}
            size="lg"
            className="w-full"
            pulse={canProceed}
          >
            Continuar
          </AnimatedButton>
        </motion.div>

        {/* Encouragement text */}
        <motion.p
          className="text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Tu nombre nos ayuda a crear una experiencia única para ti ✨
        </motion.p>
      </div>
    </InteractiveQuestionCard>
  );
};