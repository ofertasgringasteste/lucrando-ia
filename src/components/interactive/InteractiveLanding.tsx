import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { AnimatedButton } from '@/components/animations';
import { 
  createEntranceAnimation, 
  triggerHapticFeedback,
  prefersReducedMotion 
} from '@/utils/animations';
import { setUserName } from '@/hooks/useLocalStorage';
import { trackingEvents } from '@/utils/tracking';

interface InteractiveLandingProps {
  onStartQuiz: () => void;
}

export const InteractiveLanding = ({ onStartQuiz }: InteractiveLandingProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showNameInput, setShowNameInput] = useState(false);
  const [userName, setUserNameState] = useState('');
  const [nameError, setNameError] = useState('');

  // Initialize visibility and tracking
  useEffect(() => {
    setIsVisible(true);
    
    // Track landing page view
    trackingEvents.pageView('Interactive Landing');
    trackingEvents.viewContent('Landing Page Quiz');
  }, []);

  const handleDiscoverPotential = () => {
    triggerHapticFeedback([50, 100, 50]);
    setShowNameInput(true);
    
    // Track CTA click
    trackingEvents.ctaClick('Discover Potential', 'Landing Page');
  };

  const handleNameSubmit = () => {
    if (userName.trim().length < 2) {
      setNameError('Por favor, ingresa tu nombre (mínimo 2 caracteres)');
      return;
    }
    
    setUserName(userName.trim());
    setNameError('');
    
    // Track lead generation and quiz start
    trackingEvents.leadGenerated(userName.trim());
    trackingEvents.quizStarted(userName.trim());
    
    triggerHapticFeedback([50, 100, 50]);
    onStartQuiz();
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserNameState(e.target.value);
    setNameError('');
  };

  // Simplified landing without typewriter effect

  const containerVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = createEntranceAnimation('up', 30);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Matrix Rain Effect */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute text-green-400 mono text-xs pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20,
            }}
            animate={{
              y: [0, window.innerHeight + 40],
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

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {/* Terminal and Money icons */}
        <motion.div
          className="flex items-center justify-center mb-6 space-x-4"
          variants={itemVariants}
        >
                     <motion.div
             animate={{ rotate: [0, 360] }}
             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
             className="text-green-400 text-4xl mono"
           >
             {'>'}_
           </motion.div>
          <div className="text-6xl">💰</div>
        </motion.div>

        {/* Main Title with Typewriter Effect */}
        <motion.div
          className="text-center mb-6"
          variants={itemVariants}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-green-400 mb-2 mono leading-tight">
            GANA $200 EN 1 DÍA
          </h1>
          <h2 className="text-xl md:text-2xl text-green-300 leading-tight mono">
            SOLO EVALUANDO IAs
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-green-300 mb-8 max-w-2xl mono"
          variants={itemVariants}
        >
          MÉTODO REVELADO: SIN EXPERIENCIA • SIN INVERSIÓN • RESULTADOS EN 24H
        </motion.p>



        {/* Name Input Section */}
        {showNameInput ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
            variants={itemVariants}
          >
            <div className="matrix-card p-6">
              <h3 className="text-green-400 mono text-center mb-4">
                [ACCESO EXCLUSIVO - INGRESA TU NOMBRE]
              </h3>
              
              <div className="space-y-4">
                <input
                  type="text"
                  value={userName}
                  onChange={handleNameChange}
                  placeholder="Nombre completo..."
                  className="matrix-input w-full p-4 text-lg text-center"
                  maxLength={50}
                  autoFocus
                />
                
                {nameError && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-400 text-sm text-center mono"
                  >
                    [ERROR: {nameError}]
                  </motion.p>
                )}
                
                <button
                  onClick={handleNameSubmit}
                  disabled={userName.trim().length < 2}
                  className="matrix-button w-full py-4 text-lg font-bold mono disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="flex items-center justify-center space-x-3">
                    <span>ACTIVAR MÉTODO $200/DÍA</span>
                    <span>→</span>
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div variants={itemVariants}>
            <button
              onClick={handleDiscoverPotential}
              className="matrix-button px-8 py-4 text-lg font-bold mono hover:scale-105 transition-transform duration-300"
            >
              <span className="flex items-center space-x-3">
                <span>GANAR $200 HOY</span>
                <span>→</span>
              </span>
            </button>
          </motion.div>
        )}

        {/* Status Indicator */}
        <motion.div
          className="mt-8 matrix-card p-3"
          variants={itemVariants}
        >
          <div className="flex items-center justify-center space-x-2 text-green-400 text-sm mono">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
            <span>[STATUS: Sistema listo para análisis]</span>
          </div>
        </motion.div>
      </motion.div>


    </div>
  );
};