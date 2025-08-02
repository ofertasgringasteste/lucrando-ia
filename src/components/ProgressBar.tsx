import { motion } from 'framer-motion';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Clean Progress Track */}
      <div className="relative h-6 bg-gray-900 rounded-lg border border-emerald-400/30 overflow-hidden">
        
        {/* Progress Fill */}
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 relative overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Subtle glow effect */}
          <motion.div
            className="absolute inset-0 bg-emerald-300/20"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Simple step indicators */}
        <div className="absolute inset-0 flex items-center justify-between px-2">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber <= currentStep;
            
            return (
              <motion.div
                key={index}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  isCompleted
                    ? 'bg-white shadow-lg'
                    : 'bg-gray-600'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
              />
            );
          })}
        </div>
      </div>

      {/* Progress display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-2 text-center"
      >
        <div className="text-xs text-emerald-400/70 flex items-center justify-center space-x-4">
          {/* Progress percentage */}
          <span className="flex items-center space-x-1">
            {progress.toFixed(0).padStart(3, '0').split('').map((digit, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                className="font-bold"
              >
                {digit}
              </motion.span>
            ))}
            <span>%</span>
          </span>
          
          {/* Separator */}
          <span className="text-emerald-600">|</span>
          
          {/* Step counter */}
          <span className="text-emerald-300">
            [{currentStep.toString().padStart(2, '0')}/{totalSteps.toString().padStart(2, '0')}]
          </span>
        </div>
      </motion.div>

    </div>
  );
};