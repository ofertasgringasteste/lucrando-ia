import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Cpu, Zap, TrendingUp, Users, Clock, DollarSign } from 'lucide-react';

interface AIAnalysisPopupProps {
  userName: string;
  onComplete: () => void;
}

export const AIAnalysisPopup = ({ userName, onComplete }: AIAnalysisPopupProps) => {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { user: "María", amount: "$347", time: "hace 2 min" },
    { user: "Rosa", amount: "$156", time: "hace 5 min" },
    { user: "Carmen", amount: "$289", time: "hace 8 min" }
  ];

  useEffect(() => {
    // Stage progression
    const stageTimer = setTimeout(() => {
      if (stage < 4) {
        setStage(stage + 1);
      }
    }, 1500);

    // Progress animation
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 30);

    // Show notifications after 3 seconds
    if (stage === 2) {
      setTimeout(() => setShowNotifications(true), 1000);
    }

    return () => {
      clearTimeout(stageTimer);
      clearInterval(progressTimer);
    };
  }, [stage]);

  const stages = [
    "ESCANEANDO TU PERFIL...",
    "COMPARANDO CON 2,847 CASOS DE ÉXITO...",
    "ANALIZANDO PATRÓN DE GANANCIAS...",
    "GENERANDO RECOMENDACIÓN IA...",
    "ANÁLISIS COMPLETO"
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-6">
      
      {/* Tech Background Effects */}
      <div className="absolute inset-0">
        {/* Glitch effect overlay */}
        <motion.div
          className="absolute inset-0 bg-green-400/5"
          animate={{
            opacity: [0, 0.3, 0, 0.5, 0],
            scale: [1, 1.02, 1, 1.01, 1]
          }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
        />

        {/* Matrix rain effect */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-400/20 mono text-xs pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: -50,
            }}
            animate={{
              y: [0, typeof window !== 'undefined' ? window.innerHeight + 100 : 800],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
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
      <div className="relative z-10 max-w-lg w-full">
        
        {/* AI Analysis Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="matrix-card p-8"
        >
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <Cpu className="w-16 h-16 text-cyan-400" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-green-400 mb-2 mono">
              🤖 IA ANALIZANDO
            </h2>
            
            <motion.p
              key={stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-300 mono text-sm"
            >
              {stages[stage]}
            </motion.p>
          </div>

          {/* Progress Section */}
          <div className="mb-8">
            <div className="matrix-progress">
              <motion.div
                className="matrix-progress-fill relative"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/30"
                  animate={{ x: [-100, 200] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            </div>
            
            <div className="flex justify-between mt-2 text-xs mono">
              <span className="text-green-400">{progress}% COMPLETO</span>
              <span className="text-green-300">PROCESANDO...</span>
            </div>
          </div>

          {/* Results Section */}
          <AnimatePresence>
            {stage >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 mb-8"
              >
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="matrix-card p-4 text-center"
                  >
                    <TrendingUp className="w-6 h-6 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-400 mono">94%</div>
                    <div className="text-xs text-green-300 mono">PROBABILIDAD</div>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="matrix-card p-4 text-center"
                  >
                    <DollarSign className="w-6 h-6 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-400 mono">$6.8K</div>
                    <div className="text-xs text-green-300 mono">POTENCIAL/MES</div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="matrix-card p-4"
                >
                  <div className="flex items-center space-x-3">
                    <Zap className="w-6 h-6 text-green-400" />
                    <div>
                      <div className="text-green-400 font-semibold mono">
                        🎯 RECOMENDACIÓN IA: ¡ACTÚA HOY!
                      </div>
                      <div className="text-green-300 text-sm mono">
                        Tu perfil coincide con casos de éxito de $200+ diarios
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Continue Button */}
          <AnimatePresence>
            {stage >= 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <button
                  onClick={onComplete}
                  className="matrix-button w-full h-14 text-lg font-bold mono relative overflow-hidden"
                >
                  <motion.div
                    className="flex items-center justify-center space-x-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Cpu className="w-5 h-5" />
                    <span>CONTINUAR ANÁLISIS</span>
                    <Zap className="w-5 h-5" />
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{ opacity: [0, 0.4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Live Notifications */}
        <AnimatePresence>
          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              className="fixed top-4 right-4 space-y-2 z-50"
            >
              {notifications.map((notif, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.5 }}
                  className="bg-green-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-green-400 shadow-lg"
                >
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                    <span className="font-bold">{notif.user}</span>
                    <span>ganó {notif.amount}</span>
                    <span className="text-green-200 text-xs">({notif.time})</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}; 