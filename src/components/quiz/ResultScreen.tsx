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

// Enhanced Multi-Stage Loading Calculator Component
const LoadingCalculator = ({ onComplete }: { onComplete: () => void }) => {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  
  // Enhanced stages with specific timing and messaging
  const stages = [
    {
      duration: 7000, // 7 seconds
      title: "ANALIZANDO TUS RESPUESTAS",
      messages: [
        "Procesando datos demográficos...",
        "Evaluando nivel de conocimiento...",
        "Analizando motivación y disponibilidad...",
        "Calculando compatibilidad con IA..."
      ],
      icon: "🤖",
      color: "text-emerald-400"
    },
    {
      duration: 3000, // 3 seconds
      title: "TU PLAN ESTÁ LISTO",
      messages: [
        "Generando estrategia personalizada...",
        "Optimizando para tu perfil...",
        "Finalizando recomendaciones..."
      ],
      icon: "📋",
      color: "text-yellow-400"
    },
    {
      duration: 5000, // 5 seconds 
      title: "EL PODER DE LA IA",
      messages: [
        "La IA genera $2.7 billones globalmente...",
        "Solo el 12% monetiza correctamente...",
        "Tu tienes el perfil perfecto...",
        "Es momento de actuar..."
      ],
      icon: "💡",
      color: "text-blue-400"
    },
    {
      duration: 4000, // 4 seconds
      title: "COMUNIDAD EXCLUSIVA",
      messages: [
        "10,247 personas ya empezaron...",
        "Resultados promedio: $400/mes...",
        "97% recomienda el programa...",
        "Tu espacio está reservado..."
      ],
      icon: "👥",
      color: "text-purple-400"
    }
  ];

  const currentStage = stages[stage];
  const stageMessages = currentStage?.messages || [];

  useEffect(() => {
    if (!currentStage) {
      onComplete();
      return;
    }

    // Progress timer for current stage
    const progressIncrement = 100 / (currentStage.duration / 100);
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          // Move to next stage or complete
          if (stage < stages.length - 1) {
            setTimeout(() => {
              setStage(stage + 1);
              setProgress(0);
              setCurrentMessage(0);
            }, 500);
          } else {
            setTimeout(onComplete, 500);
          }
          return 100;
        }
        return prev + progressIncrement;
      });
    }, 100);

    // Message rotation timer
    const messageTimer = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % stageMessages.length);
    }, Math.max(800, currentStage.duration / stageMessages.length));

    return () => {
      clearInterval(timer);
      clearInterval(messageTimer);
    };
  }, [stage, currentStage, stageMessages.length, onComplete]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Matrix Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="matrix-minimal"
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
        
        {/* Stage Header */}
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <motion.h1 
                            className={`text-2xl font-bold ${currentStage.color}`}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {currentStage.title}
          </motion.h1>
          
          {/* Stage Indicator */}
          <div className="flex justify-center space-x-2">
            {stages.map((_, index) => (
              <motion.div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === stage ? 'bg-emerald-400' :
                index < stage ? 'bg-emerald-400/50' : 'bg-gray-600'
                }`}
                animate={index === stage ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              />
            ))}
          </div>
        </motion.div>

        {/* Loading Animation */}
        <motion.div
          key={stage}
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
            <div className={`w-full h-full border-4 border-opacity-20 border-t-opacity-100 rounded-full ${
              currentStage.color.replace('text-', 'border-')
            }`}></div>
          </motion.div>
          
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            {currentStage.icon}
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
            key={`${stage}-${currentMessage}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
                            className={`text-lg font-medium ${currentStage.color}`}
          >
            {stageMessages[currentMessage]}
          </motion.p>
          
          <div className="flex justify-between text-xs">
            <span className="text-emerald-300">
              ETAPA {stage + 1} DE {stages.length}
            </span>
            <span className="text-emerald-400">
              {Math.round(progress)}% COMPLETO
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ResultScreen = ({ result, userName, onViewGuide }: ResultScreenProps) => {
  const [showLoading, setShowLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [ctaVariation, setCTAVariation] = useState(0);

  // Multiple CTA variations for A/B testing
  const ctaVariations = [
    {
      text: "¡QUIERO MI GUÍA DE $580/MES POR SOLO $2.99!",
      subtitle: "🔥 97% de descuento - Solo HOY",
      emoji: "💰"
    },
    {
      text: "¡SÍ! ACCESO INMEDIATO A MI PLAN PERSONALIZADO",
      subtitle: "⚡ Resultados garantizados en 48h",
      emoji: "🚀"
    },
    {
      text: "NO QUIERO PERDER ESTA OPORTUNIDAD ÚNICA",
      subtitle: "🎯 Solo quedan pocas plazas disponibles",
      emoji: "🔥"
    }
  ];

  // Personalized results based on quiz answers (to be connected with actual answers)
  const getPersonalizedResult = () => {
    // This will be connected to actual quiz answers in next phase
    const profiles = {
      beginner_motivated: {
        title: "PRINCIPIANTE CON MENTALIDAD GANADORA",
        probability: "92%",
        timeToResult: "3-7 días",
        monthlyPotential: "$420-680",
        personalizedMessage: "Tu motivación es tu mayor fortaleza. Con la guía correcta, puedes superar a muchos 'expertos'.",
        benefits: [
          "Plan paso a paso diseñado para principiantes",
          "Herramientas GRATUITAS incluidas",
          "Soporte directo para dudas",
          "Estrategias que NO requieren experiencia previa"
        ]
      },
      beginner_skeptical: {
        title: "ESCÉPTICO INTELIGENTE",
        probability: "87%",
        timeToResult: "5-10 días", 
        monthlyPotential: "$280-480",
        personalizedMessage: "Tu escepticismo es sabio. Por eso mismo, cuando veas que funciona, serás imparable.",
        benefits: [
          "Pruebas REALES de cada estrategia",
          "Empiezas sin inversión de dinero",
          "Resultados verificables paso a paso",
          "Garantía de devolución total"
        ]
      },
      expert_frustrated: {
        title: "EXPERTO FRUSTRADO → PRÓXIMO ÉXITO",
        probability: "95%",
        timeToResult: "1-3 días",
        monthlyPotential: "$680-1200",
        personalizedMessage: "Ya tienes el conocimiento. Solo te falta el SISTEMA correcto para monetizar.",
        benefits: [
          "Monetización avanzada de IA",
          "Sistemas automatizados incluidos", 
          "Estrategias de escala rápida",
          "Acceso a comunidad VIP"
        ]
      }
    };

    // Default to beginner_motivated for now
    return profiles.beginner_motivated;
  };

  const personalizedResult = getPersonalizedResult();

  // Track quiz completion on mount
  useEffect(() => {
    trackingEvents.quizCompleted(result, userName);
    // Randomize CTA variation on load
    setCTAVariation(Math.floor(Math.random() * ctaVariations.length));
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
            className="matrix-minimal"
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
            
            <h1 className="text-4xl md:text-5xl font-bold text-emerald-400 leading-tight mono">
              ¡INCREÍBLE {userName.toUpperCase()}! 🚀
            </h1>
            
            <motion.h2 
              className="text-2xl text-emerald-300 font-semibold mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              TU PERFIL: {personalizedResult.title}
            </motion.h2>
            
            <motion.p
              className="text-lg text-emerald-300/80 leading-relaxed mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {personalizedResult.personalizedMessage}
            </motion.p>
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
            <p className="text-emerald-300 text-lg mb-6 mono">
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
                    <TrendingUp className="w-6 h-6 text-emerald-400" />
                    <span className="text-emerald-300 font-medium mono">PROBABILIDAD ÉLITE</span>
                  </div>
                  <motion.span 
                    className="text-2xl font-bold text-emerald-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                  >
                    {personalizedResult.probability}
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
                    {personalizedResult.timeToResult}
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
                    {personalizedResult.monthlyPotential}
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
              <h3 className="text-white font-semibold">⚡ PLAN ACELERADO OPTIMIZADO PARA TI</h3>
            </div>
            
            <div className="space-y-2">
              {personalizedResult.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2 + index * 0.1 }}
                  className="flex items-center space-x-2 text-left"
                >
                  <span className="text-emerald-400 text-sm">✓</span>
                  <span className="text-emerald-300 text-sm mono">{benefit}</span>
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
                  <span>{ctaVariations[ctaVariation].emoji}</span>
                  <span className="text-center">{ctaVariations[ctaVariation].text}</span>
                  <span>{ctaVariations[ctaVariation].emoji}</span>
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
              className="text-emerald-300 text-sm mt-4 mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {ctaVariations[ctaVariation].subtitle}
            </motion.p>

            {/* Final Urgency + Guarantee */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-4 space-y-3"
            >
              {/* Price Justification */}
              <motion.div
                className="bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-lg p-3 border border-red-400/30"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="text-red-400 font-bold text-sm mono text-center">
                  💸 PRECIO DE LANZAMIENTO: $2.99 (Valor real: $97)
                </p>
                <p className="text-red-300 text-xs mono text-center mt-1">
                  Solo las primeras 100 personas - Después vuelve al precio normal
                </p>
              </motion.div>

              {/* Social Proof */}
              <p className="text-emerald-400 text-xs mono text-center">
                🔥 {Math.floor(Math.random() * 47) + 12} personas compraron en la última hora
              </p>

              {/* Guarantee */}
              <motion.div
                className="matrix-card-clean"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <p className="text-emerald-400 text-xs mono text-center">
                  ✅ GARANTÍA: Si no ganas al menos $50 en 30 días, devolvemos tu dinero
                </p>
              </motion.div>

              {/* Scarcity */}
              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-yellow-400 font-bold text-xs mono text-center"
              >
                ⏰ Solo quedan {Math.floor(Math.random() * 15) + 3} espacios disponibles HOY
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};