import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { createEntranceAnimation, prefersReducedMotion } from '@/utils/animations';

interface InteractiveQuestionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  step: number;
  totalSteps: number;
  className?: string;
}

export const InteractiveQuestionCard = ({
  title,
  subtitle,
  children,
  step,
  totalSteps,
  className
}: InteractiveQuestionCardProps) => {
  const containerVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 0.4,
        staggerChildren: 0.1
      }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  const itemVariants = createEntranceAnimation('up', 20);

  return (
    <motion.div
      className={cn(
        "w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12",
        className
      )}
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Step Indicator */}
      <motion.div
        className="flex items-center justify-between mb-8"
        variants={itemVariants}
      >
        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-green-400 rounded-full flex items-center justify-center text-black font-bold mono">
            {step}
          </div>
          <div className="text-sm text-gray-500">
            Pregunta {step} de {totalSteps}
          </div>
        </div>
        
        {/* Progress dots */}
        <div className="flex space-x-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <motion.div
              key={i}
              className={cn(
                "w-2 h-2 rounded-full",
                i < step ? "bg-blue-500" : "bg-gray-300"
              )}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            />
          ))}
        </div>
      </motion.div>

      {/* Question Title */}
      <motion.h2
        className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight"
        variants={itemVariants}
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          className="text-lg text-gray-600 mb-8"
          variants={itemVariants}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Question Content */}
      <motion.div variants={itemVariants}>
        {children}
      </motion.div>
    </motion.div>
  );
};