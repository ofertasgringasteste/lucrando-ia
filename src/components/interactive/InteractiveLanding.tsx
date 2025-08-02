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


  // Initialize visibility and tracking
  useEffect(() => {
    setIsVisible(true);
    
    // Track landing page view
    trackingEvents.pageView('Interactive Landing');
    trackingEvents.viewContent('Landing Page Quiz');
  }, []);

  const handleDiscoverPotential = () => {
    triggerHapticFeedback([50, 100, 50]);
    
    // Set default name and go directly to quiz
    setUserName('Usuario');
    
    // Track events
    trackingEvents.ctaClick('Discover Potential', 'Landing Page');
    trackingEvents.leadGenerated('Usuario');
    trackingEvents.quizStarted('Usuario');
    
    // Start quiz immediately
    onStartQuiz();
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
    <div className="min-h-screen bg-black relative overflow-hidden hero-clean">
      {/* Minimalist Background Elements */}
      <div className="absolute inset-0">
        {/* Subtle Matrix Rain Effect */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="matrix-minimal"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20,
            }}
            animate={{
              y: [0, window.innerHeight + 40],
              opacity: [0, 0.15, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "linear"
            }}
          >
            {Math.random().toString(2).substr(2, 3)}
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 section-clean text-center"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {/* Clean Icon */}
        <motion.div
          className="mb-6"
          variants={itemVariants}
        >
          <div className="text-6xl mb-3">💰</div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-emerald-500 rounded-full mx-auto"
          />
        </motion.div>

        {/* Aggressive Main Title */}
        <motion.div
          className="mb-6"
          variants={itemVariants}
        >
          <h1 className="title-clean text-center">
            GANA $200 DIARIOS
          </h1>
          <h2 className="subtitle-clean text-center">
            EVALUANDO HERRAMIENTAS DE IA DESDE TU CELULAR
          </h2>
          
          <div className="text-center mt-4">
            <p className="text-amber-400 font-bold text-lg">
              MÉTODO EXCLUSIVO REVELADO
            </p>
          </div>
        </motion.div>

        {/* Aggressive Benefits */}
        <motion.div
          className="feature-list-clean max-w-md mx-auto mb-6"
          variants={itemVariants}
        >
          {[
            { icon: '⚡', text: 'SIN EXPERIENCIA PREVIA NECESARIA' },
            { icon: '📱', text: 'SOLO NECESITAS UN CELULAR' },
            { icon: '💰', text: 'RESULTADOS GARANTIZADOS EN 24H' },
            { icon: '🌎', text: 'TRABAJA DESDE CUALQUIER LUGAR' }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              className="feature-item-clean"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <span className="feature-icon">{benefit.icon}</span>
              <span className="text-white font-bold text-sm">{benefit.text}</span>
            </motion.div>
          ))}
        </motion.div>



        {/* Main CTA Button */}
        <motion.div variants={itemVariants}>
          <button
            onClick={handleDiscoverPotential}
            className="matrix-button-clean text-lg font-bold px-12 py-4"
          >
            <span className="flex items-center space-x-2">
              <span>¡DESCUBRIR MÉTODO SECRETO!</span>
              <span>🔥</span>
            </span>
          </button>
        </motion.div>

        {/* Status Indicator */}
        <motion.div
          className="mt-6 text-center"
          variants={itemVariants}
        >
          <div className="flex items-center justify-center space-x-2 text-emerald-400 text-xs font-semibold">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
            />
            <span>SISTEMA ACTIVO • DISPONIBLE AHORA</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};