import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, ArrowRight } from 'lucide-react';
import { QuizQuestion } from '@/types/quiz';
import { usePerformance } from '@/hooks/usePerformance';
import { ParticleEffect } from './ParticleEffect';
import { trackingEvents } from '@/utils/tracking';

interface QuestionCardProps {
  question: QuizQuestion;
  answer: any;
  userName: string;
  onAnswer: (answer: any) => void;
  onNext: () => void;
}

// Debounce utility
const useDebounce = (callback: Function, delay: number) => {
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  const debouncedCallback = useCallback((...args: any[]) => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    
    const timer = setTimeout(() => {
      callback(...args);
    }, delay);
    
    setDebounceTimer(timer);
  }, [callback, delay, debounceTimer]);

  useEffect(() => {
    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
    };
  }, [debounceTimer]);

  return debouncedCallback;
};

export const QuestionCard = ({ question, answer, userName, onAnswer, onNext }: QuestionCardProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState(answer || '');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  // Reset selectedAnswer when question changes
  useEffect(() => {
    setSelectedAnswer(answer || '');
  }, [question.id, answer]);

  const { 
    isMobile, 
    shouldReduceAnimations
  } = usePerformance();

  // Debounced answer selection for better performance
  const debouncedOnAnswer = useDebounce(onAnswer, 100);

  const handleAnswerSelect = useCallback((answerId: string) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setSelectedAnswer(answerId);
    debouncedOnAnswer(answerId);
    
    // Track answer selection
    const answerText = question.answers?.find(a => a.id === answerId)?.text || answerId;
    const currentQuestionNumber = question.title.includes('1') ? 1 : 
                                 question.title.includes('2') ? 2 : 
                                 question.title.includes('3') ? 3 : 
                                 question.title.includes('4') ? 4 : 
                                 question.title.includes('5') ? 5 : 
                                 question.title.includes('6') ? 6 : 0;
    
    trackingEvents.quizQuestionAnswered(question.id, answerText, currentQuestionNumber);
    
    // Trigger particle effect
    setShowParticles(true);
    
    // Reset animation flag
    setTimeout(() => setIsAnimating(false), 200);
  }, [isAnimating, debouncedOnAnswer, question]);

  const handleInputChange = useCallback((value: string) => {
    setSelectedAnswer(value);
    debouncedOnAnswer(value);
  }, [debouncedOnAnswer]);

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    onNext();
  }, [isAnimating, onNext]);

  const canProceed = selectedAnswer && (question.type !== 'toggle' || selectedAnswer !== 'curious');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="container-clean w-full"
    >
      <div className="relative">
        {/* Subtle Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-emerald-500/5 rounded-xl"></div>
        </div>

                                  <div className={`matrix-card-clean relative ${
                  question.isInsight 
                    ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-400/30' 
                    : question.isAggressive 
                    ? 'bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-400/30'
                    : question.isConscious
                    ? 'bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border-purple-400/30'
                    : question.isTestimony
                    ? 'bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border-amber-400/30'
                    : ''
                }`}>
          {/* Simple Question Header */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-center mb-6"
          >
            <div className="text-5xl mb-4">
              {question.isInsight ? '💡' 
               : question.isAggressive ? '⚡' 
               : question.isConscious ? '🧠'
               : question.isTestimony ? '⭐'
               : '🤔'}
            </div>
          </motion.div>

          {/* Question Title */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center mb-6"
          >
            <h2 className={`text-xl md:text-2xl font-bold leading-tight mb-3 ${
              question.isInsight ? 'text-yellow-400' 
              : question.isAggressive ? 'text-red-400' 
              : question.isConscious ? 'text-purple-400'
              : question.isTestimony ? 'text-amber-400'
              : 'text-emerald-400'
            }`}>
              {question.title.replace('[NOME]', userName.toUpperCase())}
            </h2>
            
            {/* Subtitle */}
            {question.subtitle && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-sm md:text-base text-gray-400 mb-3 leading-relaxed"
              >
                {question.subtitle}
              </motion.p>
            )}
            
            <motion.div 
              className={`w-16 h-0.5 mx-auto rounded-full ${
                question.isInsight ? 'bg-yellow-400/50' 
                : question.isAggressive ? 'bg-red-400/50'
                : question.isConscious ? 'bg-purple-400/50'
                : question.isTestimony ? 'bg-amber-400/50'
                : 'bg-green-400/50'
              }`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </motion.div>

        {/* Input Type Question */}
        {question.type === 'name' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <Input
              type="text"
              value={selectedAnswer}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={question.placeholder}
              className="w-full p-4 text-lg text-center bg-gray-900 border border-gray-700 rounded-xl text-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
              autoFocus={!isMobile}
            />
          </motion.div>
        )}

        {/* Choice Type Questions */}
        {question.type === 'choice' && question.answers && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-2 mb-4"
          >
            {question.answers.map((answerOption, index) => (
              <motion.div
                key={answerOption.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="relative"
              >
                <motion.button
                  onClick={() => handleAnswerSelect(answerOption.id)}
                  whileHover={shouldReduceAnimations ? {} : { 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full p-4 text-left rounded-xl transition-all duration-300 touch-target relative overflow-hidden group ${
                    selectedAnswer === answerOption.id
                      ? 'bg-emerald-500/20 text-emerald-300 border-2 border-emerald-400 shadow-lg shadow-emerald-400/25'
                      : 'bg-gray-900/70 text-gray-300 hover:bg-emerald-400/10 border-2 border-gray-700/50 hover:border-emerald-400/50'
                  }`}
                >
                  {/* Particle Effect */}
                  <ParticleEffect 
                    trigger={showParticles && selectedAnswer === answerOption.id}
                    onComplete={() => setShowParticles(false)}
                  />
                  
                  {/* Hover Effect */}
                  <motion.div 
                    className="absolute inset-0 bg-emerald-400/5"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Selected State Effect */}
                  {selectedAnswer === answerOption.id && (
                    <motion.div
                      className="absolute inset-0 bg-emerald-400/10"
                      animate={{ 
                        opacity: [0, 0.2, 0]
                      }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity
                      }}
                    />
                  )}
                  
                  <div className="flex items-center space-x-3 relative z-10">
                    {/* Animated Emoji */}
                    <motion.div 
                      className="text-2xl"
                      animate={selectedAnswer === answerOption.id ? {
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0]
                      } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {answerOption.emoji}
                    </motion.div>
                    
                    {/* Text */}
                    <span className={`flex-1 text-base font-medium ${
                      selectedAnswer === answerOption.id ? 'text-emerald-300' : 'text-gray-300'
                    }`}>
                      {answerOption.text}
                    </span>
                    
                    {/* Selection Indicator */}
                    <div className="relative">
                      {selectedAnswer === answerOption.id ? (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          className="w-8 h-8 bg-emerald-400 rounded-full flex items-center justify-center"
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                          >
                            <Check className="w-5 h-5 text-black" />
                          </motion.div>
                        </motion.div>
                      ) : (
                        <div className="w-8 h-8 border-2 border-gray-600 rounded-full group-hover:border-emerald-400/50 transition-colors duration-300" />
                      )}
                      
                      {/* Pulsing Ring for Selected */}
                      {selectedAnswer === answerOption.id && (
                        <motion.div
                          className="absolute inset-0 border-2 border-emerald-400 rounded-full"
                          animate={{ 
                            scale: [1, 1.5, 1],
                            opacity: [1, 0, 1]
                          }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity 
                          }}
                        />
                      )}
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Toggle Type Questions */}
        {question.type === 'toggle' && question.answers && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-3 mb-6"
          >
            {question.answers.map((answerOption, index) => {
              const isDisabled = answerOption.id === 'curious';
              
              return (
                <motion.button
                  key={answerOption.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => !isDisabled && handleAnswerSelect(answerOption.id)}
                  whileHover={!isDisabled && !shouldReduceAnimations ? { scale: 1.02 } : {}}
                  whileTap={!isDisabled ? { scale: 0.98 } : {}}
                  className={`w-full p-4 text-left rounded-xl transition-all duration-300 touch-target ${
                    isDisabled
                      ? 'bg-red-900/20 text-red-400 cursor-not-allowed border border-red-500/50'
                      : selectedAnswer === answerOption.id
                      ? 'bg-emerald-400/20 text-white border border-emerald-400'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-emerald-400/10 border border-gray-700'
                  }`}
                  disabled={isDisabled}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{answerOption.emoji}</span>
                    <div className="flex-1">
                      <div>{answerOption.text}</div>
                      {isDisabled && (
                        <div className="text-red-400 text-sm mt-1">
                          ⚠️ Opción no disponible
                        </div>
                      )}
                    </div>
                    
                    {selectedAnswer === answerOption.id && !isDisabled && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-6 h-6 bg-emerald-400 rounded-full flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 text-black" />
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* Next Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          {/* Progress Indicator */}
          <motion.div 
            className="text-center mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-emerald-400/70 text-base">
              {canProceed ? '✅ Perfecto, continuemos' : '👆 Selecciona tu respuesta'}
            </p>
          </motion.div>

          <motion.div
            className="relative"
            whileHover={canProceed ? { scale: 1.02 } : {}}
            whileTap={canProceed ? { scale: 0.98 } : {}}
          >
            <Button
              onClick={handleNext}
              disabled={!canProceed}
              className={`matrix-button-clean w-full h-12 text-base font-bold relative overflow-hidden transition-all duration-300 ${
                canProceed 
                  ? 'bg-emerald-400 text-black hover:bg-emerald-300 shadow-lg shadow-emerald-400/25' 
                  : 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
              }`}
            >
              {/* Scan Lines Effect */}
              {canProceed && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    repeatDelay: 1 
                  }}
                />
              )}
              
              {/* Button Content */}
              <motion.div 
                className="flex items-center justify-center space-x-2 relative z-10"
                animate={canProceed ? {
                  scale: [1, 1.05, 1]
                } : {}}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
              >
                {canProceed ? (
                  <>
                    <motion.span 
                      className="font-bold"
                      animate={{ 
                        opacity: [1, 0.8, 1] 
                      }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      CONTINUAR
                    </motion.span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                  </>
                ) : (
                  <span>Selecciona una opción...</span>
                )}
              </motion.div>

              {/* Pulsing Border for Active */}
              {canProceed && (
                <motion.div
                  className="absolute inset-0 border-2 border-emerald-400 rounded-lg"
                  animate={{ 
                    opacity: [0, 0.5, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity 
                  }}
                />
              )}
            </Button>
          </motion.div>

          {/* Error message for invalid selections */}
          <AnimatePresence>
            {question.type === 'toggle' && selectedAnswer === 'curious' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center"
              >
                <p className="text-red-400 text-sm">
                  ⚠️ Selecciona una opción válida para continuar
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        </div>
      </div>
    </motion.div>
  );
};