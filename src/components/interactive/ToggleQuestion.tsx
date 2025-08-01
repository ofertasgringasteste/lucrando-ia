import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedButton } from '@/components/animations';
import { InteractiveQuestionCard } from './InteractiveQuestionCard';
import { triggerHapticFeedback } from '@/utils/animations';

interface ToggleChoice {
  id: string;
  text: string;
  emoji: string;
  value: number;
  description?: string;
}

interface ToggleQuestionProps {
  title: string;
  subtitle?: string;
  choices: ToggleChoice[];
  selectedValue?: string;
  onAnswer: (choiceId: string) => void;
  onNext: () => void;
  step: number;
  restrictive?: boolean; // Only allow specific answers to proceed
}

export const ToggleQuestion = ({
  title,
  subtitle,
  choices,
  selectedValue,
  onAnswer,
  onNext,
  step,
  restrictive = false
}: ToggleQuestionProps) => {
  const [selected, setSelected] = useState<string | null>(selectedValue || null);
  const [showError, setShowError] = useState(false);

  const handleSelect = (choiceId: string) => {
    setSelected(choiceId);
    onAnswer(choiceId);
    setShowError(false);
    triggerHapticFeedback(50);
  };

  const handleNext = () => {
    if (!selected) return;

    // For restrictive questions (like ready-to-act), only allow 'yes'
    if (restrictive && selected !== 'yes') {
      setShowError(true);
      triggerHapticFeedback([100, 50, 100]);
      return;
    }

    onNext();
  };

  const canProceed = selected !== null;
  const isValidChoice = !restrictive || selected === 'yes';

  return (
    <InteractiveQuestionCard
      title={title}
      subtitle={subtitle}
      step={step}
      totalSteps={6}
    >
      <div className="space-y-6">
        {/* Toggle Options */}
        <div className="space-y-4">
          {choices.map((choice, index) => {
            const isSelected = selected === choice.id;
            const isDisabled = restrictive && choice.id !== 'yes' && selected === choice.id;
            
            return (
              <motion.div
                key={choice.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? choice.id === 'yes'
                      ? 'border-green-500 bg-green-50'
                      : choice.id === 'maybe'
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                onClick={() => handleSelect(choice.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-4">
                  {/* Toggle Switch */}
                  <motion.div
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      isSelected ? 'bg-blue-500' : 'bg-gray-300'
                    }`}
                    animate={{
                      backgroundColor: isSelected ? '#3b82f6' : '#d1d5db'
                    }}
                  >
                    <motion.div
                      className="w-4 h-4 bg-white rounded-full shadow-md"
                      animate={{
                        x: isSelected ? 24 : 0
                      }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </motion.div>

                  {/* Emoji */}
                  <motion.div
                    className="text-3xl"
                    animate={isSelected ? {
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {choice.emoji}
                  </motion.div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <p className={`text-lg font-medium ${
                      isSelected ? 'text-gray-900' : 'text-gray-700'
                    }`}>
                      {choice.text}
                    </p>
                    {choice.description && (
                      <p className="text-sm text-gray-500 mt-1">
                        {choice.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Selection indicator */}
                {isSelected && (
                  <motion.div
                    className="absolute top-3 right-3"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      choice.id === 'yes' ? 'bg-green-500' :
                      choice.id === 'maybe' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}>
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Error Message */}
        {showError && (
          <motion.div
            className="p-4 bg-red-50 border border-red-200 rounded-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-red-700 text-center font-medium">
              ¡Necesitamos que estés 100% comprometida para garantizar tus resultados! 💪
            </p>
            <p className="text-red-600 text-center text-sm mt-1">
              Solo personas que están listas para actuar HOY obtienen acceso.
            </p>
          </motion.div>
        )}

        {/* Continue Button */}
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
            className={`w-full ${
              isValidChoice 
                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' 
                : ''
            }`}
            pulse={canProceed && isValidChoice}
            glow={canProceed && isValidChoice}
          >
            {isValidChoice ? '¡Perfecto! Continuar' : 'Continuar'}
          </AnimatedButton>
        </motion.div>
      </div>
    </InteractiveQuestionCard>
  );
};