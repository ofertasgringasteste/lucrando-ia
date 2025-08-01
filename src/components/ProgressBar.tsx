import { motion } from 'framer-motion';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full">
      {/* Terminal-style Progress Track */}
      <div className="relative h-3 bg-gray-900 rounded border border-green-400/30 overflow-hidden">
        {/* Background scan pattern */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(90deg, transparent 0%, #00FF41 50%, transparent 100%)`,
              backgroundSize: '20px 100%',
              animation: 'scan 3s linear infinite'
            }}
          />
      </div>
        
        {/* Progress Fill */}
        <motion.div
          className="h-full bg-gradient-to-r from-green-400 to-green-500 relative overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Matrix-style scan effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-green-200/50 to-transparent"
            animate={{ x: [-100, 200] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            style={{ width: "60px" }}
          />
          
          {/* Pulsing core */}
          <motion.div
            className="absolute inset-0 bg-green-300/30"
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Terminal step indicators */}
        <div className="absolute inset-0 flex items-center justify-between px-1">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber <= currentStep;
            const isCurrent = stepNumber === currentStep;
            
            return (
              <motion.div
                key={index}
                className={`w-2 h-2 border transition-all duration-300 ${
                  isCompleted
                    ? 'bg-green-400 border-green-300 shadow-green-400/70 shadow-md'
                    : isCurrent
                    ? 'bg-green-200 border-green-100 shadow-green-200/70 shadow-lg'
                    : 'bg-gray-700 border-gray-600'
                }`}
                animate={isCurrent ? { 
                  scale: [1, 1.4, 1],
                  boxShadow: [
                    '0 0 5px rgba(0, 255, 65, 0.5)',
                    '0 0 20px rgba(0, 255, 65, 0.9)',
                    '0 0 5px rgba(0, 255, 65, 0.5)'
                  ]
                } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              />
            );
          })}
        </div>
      </div>

      {/* Terminal progress display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-2 text-center"
      >
        <div className="font-mono text-xs text-green-400/70 flex items-center justify-center space-x-4">
          {/* Binary-style progress */}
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
          <span className="text-green-600">|</span>
          
          {/* Terminal-style step counter */}
          <span className="text-green-300">
            [{currentStep.toString().padStart(2, '0')}/{totalSteps.toString().padStart(2, '0')}]
          </span>
        </div>
      </motion.div>


    </div>
  );
};