import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedCard, AnimatedButton } from '@/components/animations';
import { InteractiveQuestionCard } from './InteractiveQuestionCard';
import { triggerHapticFeedback } from '@/utils/animations';

interface Choice {
  id: string;
  text: string;
  emoji: string;
  value: number;
}

interface ChoiceQuestionProps {
  title: string;
  subtitle?: string;
  choices: Choice[];
  selectedValue?: string;
  onAnswer: (choiceId: string) => void;
  onNext: () => void;
  step: number;
  autoAdvance?: boolean;
}

export const ChoiceQuestion = ({
  title,
  subtitle,
  choices,
  selectedValue,
  onAnswer,
  onNext,
  step,
  autoAdvance = false
}: ChoiceQuestionProps) => {
  const [selected, setSelected] = useState<string | null>(selectedValue || null);

  const handleSelect = (choiceId: string) => {
    setSelected(choiceId);
    onAnswer(choiceId);
    triggerHapticFeedback(50);

    if (autoAdvance) {
      setTimeout(() => {
        onNext();
      }, 800);
    }
  };

  const canProceed = selected !== null;

  return (
    <InteractiveQuestionCard
      title={title}
      subtitle={subtitle}
      step={step}
      totalSteps={6}
    >
      <div className="space-y-6">
        {/* Choice Options */}
        <div className="grid gap-4">
          {choices.map((choice, index) => (
            <motion.div
              key={choice.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <AnimatedCard
                variant="quiz"
                selected={selected === choice.id}
                selectable={true}
                onSelect={() => handleSelect(choice.id)}
                entrance="left"
                delay={index * 0.05}
                className="cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center space-x-4">
                  <motion.div
                    className="text-3xl"
                    animate={selected === choice.id ? {
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {choice.emoji}
                  </motion.div>
                  
                  <div className="flex-1">
                    <p className="text-lg font-medium text-gray-900">
                      {choice.text}
                    </p>
                  </div>
                </div>
              </AnimatedCard>
            </motion.div>
          ))}
        </div>

        {/* Continue Button (only show if not auto-advance) */}
        {!autoAdvance && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: canProceed ? 1 : 0.5, 
              y: 0 
            }}
            transition={{ duration: 0.3 }}
          >
            <AnimatedButton
              onClick={onNext}
              disabled={!canProceed}
              size="lg"
              className="w-full"
              pulse={canProceed}
            >
              Continuar
            </AnimatedButton>
          </motion.div>
        )}

        {/* Progress indicator for auto-advance */}
        {autoAdvance && selected && (
          <motion.div
                            className="flex items-center justify-center space-x-2 text-green-400 mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-2 h-2 bg-blue-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: 2 }}
            />
            <span className="text-sm">Continuando...</span>
          </motion.div>
        )}
      </div>
    </InteractiveQuestionCard>
  );
};