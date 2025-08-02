import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizResult } from '@/types/quiz';

interface MultiResultScreenProps {
  result: QuizResult;
  userName: string;
  onComplete: () => void;
}

const MultiResultScreen = ({ result, userName, onComplete }: MultiResultScreenProps) => {
  const [currentScreen, setCurrentScreen] = useState(0);

  const screens = [
    'initial', // Tu plan está listo
    'clock', // Con pocas horas del día
    'community', // Más de X personas
    'final' // CTA final
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentScreen < screens.length - 1) {
        setCurrentScreen(currentScreen + 1);
      }
    }, currentScreen === 0 ? 3000 : 4000); // 3s for first screen, 4s for others

    return () => clearTimeout(timer);
  }, [currentScreen, screens.length]);

  const renderInitialScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
        className="text-8xl mb-6"
      >
        ✅
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-emerald-400 mb-4"
      >
        ¡Tu plan está listo!
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="text-xl text-gray-300"
      >
        Basado en tu perfil, {userName}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8"
      >
        <div className="matrix-card-clean inline-block px-6 py-3">
          <span className="text-emerald-400 font-bold text-lg">
            {result.profile}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderClockScreen = () => (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-8xl mb-6"
      >
        ⏰
      </motion.div>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="text-3xl md:text-4xl font-bold text-emerald-400 mb-4"
      >
        Con pocas horas al día
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="text-xl text-gray-300 mb-6"
      >
        Puedes generar ingresos consistentes usando solo IA
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto"
      >
        {[
          { time: "30 min", task: "Configuración inicial" },
          { time: "1-2h", task: "Trabajo diario" },
          { time: "∞", task: "Ingresos pasivos" }
        ].map((item, index) => (
          <div key={index} className="matrix-card-clean p-4">
            <div className="text-2xl font-bold text-emerald-400 mb-2">
              {item.time}
            </div>
            <div className="text-gray-300 text-sm">
              {item.task}
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );

  const renderCommunityScreen = () => (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-8xl mb-6"
      >
        👥
      </motion.div>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="text-3xl md:text-4xl font-bold text-emerald-400 mb-4"
      >
        Más de 2,847 personas
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="text-xl text-gray-300 mb-8"
      >
        Ya forman parte de "Gana Dinero con IA" y han comenzado a generar ingresos de diferentes formas
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
      >
        {[
          { icon: "🤖", text: "Chatbots" },
          { icon: "🎨", text: "Imágenes" },
          { icon: "📝", text: "Contenido" },
          { icon: "📊", text: "Análisis" },
          { icon: "🎵", text: "Audio" },
          { icon: "🎬", text: "Videos" },
          { icon: "💼", text: "Consultoría" },
          { icon: "🛍️", text: "E-commerce" }
        ].map((method, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6 + index * 0.1 }}
            className="matrix-card-clean p-3 text-center"
          >
            <div className="text-2xl mb-2">{method.icon}</div>
            <div className="text-sm text-gray-300">{method.text}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );

  const renderFinalScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
        className="text-8xl mb-6"
      >
        🚀
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-emerald-400 mb-4"
      >
        ¡Perfecto, {userName}!
      </motion.h1>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="matrix-card-clean p-6 mb-8"
      >
        <p className="text-xl text-gray-300 mb-4">
          ✅ Según tus respuestas, puedes empezar hoy mismo a ganar dinero con IA usando solo tu celular.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">{result.successProbability}%</div>
            <div className="text-sm text-gray-400">Probabilidad de éxito</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">{result.timeToResult}</div>
            <div className="text-sm text-gray-400">Primeros resultados</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">${result.monthlyPotential}</div>
            <div className="text-sm text-gray-400">Potencial mensual</div>
          </div>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onComplete}
        className="matrix-button-clean text-xl font-bold px-8 py-4"
      >
        <span className="flex items-center space-x-2">
          <span>Ver la guía ahora por solo</span>
          <span className="price-highlight">$6.99</span>
        </span>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-sm text-gray-400 mt-4"
      >
        🔒 Acceso inmediato • Garantía de satisfacción
      </motion.p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-emerald-500/5"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {currentScreen === 0 && renderInitialScreen()}
          {currentScreen === 1 && renderClockScreen()}
          {currentScreen === 2 && renderCommunityScreen()}
          {currentScreen === 3 && renderFinalScreen()}
        </AnimatePresence>

        {/* Progress Dots - only show for non-final screens */}
        {currentScreen < 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2"
          >
            {screens.slice(0, -1).map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentScreen ? 'bg-emerald-400' : 'bg-gray-600'
                }`}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MultiResultScreen;