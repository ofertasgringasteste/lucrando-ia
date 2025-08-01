import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  QUIZ_ANIMATIONS, 
  prefersReducedMotion,
  triggerHapticFeedback 
} from '@/utils/animations';

interface AnimatedProgressBarProps {
  currentStep: number;
  totalSteps: number;
  isAnimating?: boolean;
  showStepNumbers?: boolean;
  showPercentage?: boolean;
  variant?: 'default' | 'gradient' | 'minimal';
  className?: string;
  onStepClick?: (step: number) => void;
}

export const AnimatedProgressBar = ({
  currentStep,
  totalSteps,
  isAnimating = false,
  showStepNumbers = true,
  showPercentage = false,
  variant = 'default',
  className,
  onStepClick
}: AnimatedProgressBarProps) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const progress = (currentStep / totalSteps) * 100;

  // Animate progress changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 100);

    return () => clearTimeout(timer);
  }, [progress]);

  const handleStepClick = (step: number) => {
    if (onStepClick && step <= currentStep) {
      triggerHapticFeedback(30);
      onStepClick(step);
    }
  };

  const baseClasses = "w-full";
  
  const variantClasses = {
    default: "bg-gray-200 rounded-full h-3",
    gradient: "bg-gradient-to-r from-gray-200 to-gray-300 rounded-full h-4 shadow-inner",
    minimal: "bg-gray-100 rounded-sm h-2"
  };

  const progressVariants = {
    initial: { width: "0%" },
    animate: { 
      width: `${animatedProgress}%`,
      transition: prefersReducedMotion() 
        ? { duration: 0.1 } 
        : QUIZ_ANIMATIONS.progressBar.transition
    }
  };

  const stepVariants = {
    incomplete: {
      scale: 1,
      backgroundColor: "#e5e7eb",
      color: "#9ca3af",
      transition: { duration: 0.2 }
    },
    current: {
      scale: 1.1,
      backgroundColor: "#3b82f6",
      color: "#ffffff",
      transition: { duration: 0.3, type: "spring", stiffness: 300 }
    },
    completed: {
      scale: 1,
      backgroundColor: "#10b981",
      color: "#ffffff",
      transition: { duration: 0.2 }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Progress Bar */}
      <div className="relative">
        <div className={cn(baseClasses, variantClasses[variant])}>
          <motion.div
            className={cn(
              "h-full rounded-full relative overflow-hidden",
              variant === 'gradient' 
                ? "bg-green-400"
                : "bg-blue-500"
            )}
            variants={progressVariants}
            initial="initial"
            animate="animate"
          >
            {/* Shimmer effect */}
            {!prefersReducedMotion() && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ width: "50%" }}
              />
            )}
          </motion.div>
        </div>

        {/* Percentage Display */}
        {showPercentage && (
          <motion.div
            className="absolute -top-8 right-0 text-sm font-medium text-gray-600"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {Math.round(progress)}%
          </motion.div>
        )}
      </div>

      {/* Step Indicators */}
      {showStepNumbers && (
        <div className="flex justify-between items-center">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            const isClickable = onStepClick && stepNumber <= currentStep;

            return (
              <motion.div
                key={stepNumber}
                className={cn(
                  "flex flex-col items-center space-y-2",
                  isClickable && "cursor-pointer"
                )}
                onClick={() => handleStepClick(stepNumber)}
                whileHover={isClickable ? { scale: 1.05 } : undefined}
                whileTap={isClickable ? { scale: 0.95 } : undefined}
              >
                {/* Step Circle */}
                <motion.div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 border-transparent"
                  variants={stepVariants}
                  animate={
                    isCompleted ? "completed" : 
                    isCurrent ? "current" : 
                    "incomplete"
                  }
                  {...(isCurrent && !prefersReducedMotion() && {
                    variants: { ...stepVariants, ...pulseVariants },
                    animate: ["current", "animate"]
                  })}
                >
                  {isCompleted ? (
                    <motion.svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                  ) : (
                    stepNumber
                  )}
                </motion.div>

                {/* Step Label */}
                <motion.div
                  className={cn(
                    "text-xs text-center",
                    isCurrent ? "text-green-400 font-medium mono" :
                    isCompleted ? "text-green-600" :
                    "text-gray-400"
                  )}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  Paso {stepNumber}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Loading Animation */}
      {isAnimating && (
        <motion.div
                          className="flex items-center justify-center space-x-2 text-green-400 mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-2 h-2 bg-blue-600 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            className="w-2 h-2 bg-blue-600 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
          />
          <motion.div
            className="w-2 h-2 bg-blue-600 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
          />
          <span className="text-sm ml-2">Cargando...</span>
        </motion.div>
      )}
    </div>
  );
};