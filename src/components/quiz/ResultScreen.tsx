import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { QuizResult } from '@/types/quiz';
import { Sparkles, TrendingUp, Clock, DollarSign, Target, ArrowRight } from 'lucide-react';
import { trackingEvents } from '@/utils/tracking';

interface ResultScreenProps {
  result: QuizResult;
  userName: string;
  onViewGuide: () => void;
}

// Confetti component
const Confetti = () => {
  const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: `${Math.random() * 100}%`,
          }}
          initial={{
            y: -20,
            opacity: 1,
            rotate: 0,
            scale: 1
          }}
          animate={{
            y: window.innerHeight + 20,
            opacity: 0,
            rotate: 360,
            scale: 0
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 0.5,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
};

// Loading Calculator Component
const LoadingCalculator = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  
  const messages = [
    "Analizando tus respuestas...",
    "Calculando tu perfil ideal...",
    "Determinando tu potencial...",
    "Personalizando tu plan..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const messageTimer = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % messages.length);
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(messageTimer);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Matrix Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute text-green-400/20 mono text-xs pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20,
            }}
            animate={{
              y: [0, typeof window !== 'undefined' ? window.innerHeight + 40 : 800],
              opacity: [0, 0.4, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "linear"
            }}
          >
            {Math.random().toString(2).substr(2, 5)}
          </motion.div>
        ))}
      </div>

      <div className="max-w-md w-full text-center space-y-8 relative z-10">
        
        {/* Loading Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="relative"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 mx-auto mb-6"
          >
            <div className="w-full h-full border-4 border-green-400/20 border-t-green-400 rounded-full"></div>
          </motion.div>
          
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            🤖
          </motion.div>
        </motion.div>

        {/* Progress Bar */}
        <div className="space-y-4">
          <div className="matrix-progress">
            <motion.div
              className="matrix-progress-fill"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          
          <motion.p
            key={currentMessage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-green-400 text-lg font-medium mono"
          >
            {messages[currentMessage]}
          </motion.p>
          
          <p className="text-green-300 text-sm mono">
            {progress}% completo
          </p>
        </div>
      </div>
    </div>
  );
};

export const ResultScreen = ({ result, userName, onViewGuide }: ResultScreenProps) => {
  const [showLoading, setShowLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  // Track quiz completion on mount
  useEffect(() => {
    trackingEvents.quizCompleted(result, userName);
  }, [result, userName]);

  const handleLoadingComplete = () => {
    setShowLoading(false);
    setShowConfetti(true);
    // Stop confetti after 3 seconds
    setTimeout(() => setShowConfetti(false), 3000);
  };

  if (showLoading) {
    return <LoadingCalculator onComplete={handleLoadingComplete} />;
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {showConfetti && <Confetti />}
      
      {/* Matrix Background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute text-green-400/20 mono text-xs pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20,
            }}
            animate={{
              y: [0, typeof window !== 'undefined' ? window.innerHeight + 40 : 800],
              opacity: [0, 0.4, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "linear"
            }}
          >
            {Math.random().toString(2).substr(2, 5)}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-md mx-auto text-center space-y-8">
          
          {/* Success Header */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="space-y-4"
          >
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-7xl mb-4"
            >
              ✨
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-green-400 leading-tight mono">
              ¡INCREÍBLE {userName.toUpperCase()}! 🚀
            </h1>
            
            <motion.h2 
              className="text-2xl text-green-300 font-semibold mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              TU PERFIL: {result.profile}
            </motion.h2>
          </motion.div>

          {/* Urgency Alert */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-red-600/20 border-2 border-red-400 rounded-xl p-3 mb-6"
          >
            <div className="text-center">
              <motion.p
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-red-400 font-bold text-sm mono"
              >
                🚨 ALERTA: SOLO {Math.floor(Math.random() * 12) + 3} ESPACIOS RESTANTES
              </motion.p>
            </div>
          </motion.div>

          {/* Results Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-green-300 text-lg mb-6 mono">
              🎯 ANÁLISIS COMPLETO: RESULTADOS EXPLOSIVOS
            </p>
            
            <div className="grid gap-4">
              {/* Success Probability */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="matrix-card p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                    <span className="text-green-300 font-medium mono">PROBABILIDAD ÉLITE</span>
                  </div>
                  <motion.span 
                    className="text-2xl font-bold text-green-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                  >
                    {result.successProbability}%
                  </motion.span>
                </div>
              </motion.div>

              {/* Time to Result */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="matrix-card p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-6 h-6 text-yellow-400" />
                    <span className="text-white font-medium">Primer resultado</span>
                  </div>
                  <motion.span 
                    className="text-xl font-bold text-yellow-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.4, type: "spring" }}
                  >
                    {result.timeToResult}
                  </motion.span>
                </div>
              </motion.div>

              {/* Monthly Potential */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <DollarSign className="w-6 h-6 text-yellow-400" />
                    <span className="text-white font-medium">Potencial mensual</span>
                  </div>
                  <motion.span 
                    className="text-2xl font-bold text-yellow-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.6, type: "spring" }}
                  >
                    ${result.monthlyPotential.toLocaleString()}+
                  </motion.span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Personalized Benefits */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/20"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Target className="w-5 h-5 text-yellow-400" />
              <h3 className="text-white font-semibold">Tu plan personalizado incluye:</h3>
            </div>
            
            <div className="space-y-2">
              {result.personalizedBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2 + index * 0.1 }}
                  className="flex items-center space-x-2 text-left"
                >
                  <span className="text-green-400 text-sm">✓</span>
                  <span className="text-green-300 text-sm mono">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="pt-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={onViewGuide}
                className="w-full h-16 text-lg font-bold matrix-button relative overflow-hidden"
              >
                <motion.div
                  className="flex items-center space-x-3"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span>🚀</span>
                  <span>VER MI GUÍA PERSONALIZADA</span>
                  <span>⚡</span>
                </motion.div>

                {/* Pulsing effect */}
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-lg"
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </button>
            </motion.div>

            <motion.p 
              className="text-green-300 text-sm mt-4 mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              ⚡ ACCESO INMEDIATO • RESULTADOS EN 24H • GARANTÍA TOTAL
            </motion.p>

            {/* Final Urgency */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-4 text-center"
            >
              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-yellow-400 font-bold text-xs mono"
              >
                ⏰ PRECIO ESPECIAL VÁLIDO SOLO POR TIEMPO LIMITADO
              </motion.p>
              <p className="text-green-400 text-xs mt-1 mono">
                🔥 {Math.floor(Math.random() * 47) + 12} personas vieron esta página en la última hora
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};