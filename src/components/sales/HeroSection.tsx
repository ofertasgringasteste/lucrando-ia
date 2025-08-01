import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import { UserData } from '@/types/quiz';
import { trackingEvents, utmManager } from '@/utils/tracking';

interface HeroSectionProps {
  userName: string;
  userData: UserData;
}

export const HeroSection = ({ userName, userData }: HeroSectionProps) => {
  return (
    <section className="min-h-screen bg-black relative overflow-hidden">
      {/* Matrix Background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute text-green-400/20 mono text-xs pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `matrixFall ${3 + Math.random() * 2}s linear infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            {Math.random().toString(2).substr(2, 5)}
          </motion.div>
        ))}
        </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Personalized Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              className="text-6xl mb-4"
            >
              👋
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-green-400 leading-tight mono">
              ¡HOLA {userName.toUpperCase()}! 👋
              <br />
              <motion.span 
                className="text-green-300 inline-block"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                TU GUÍA PERSONALIZADA
              </motion.span>
              <br />
              ESTÁ LISTA 🚀
            </h1>
          </motion.div>

          {/* Main Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-2xl md:text-3xl text-green-300 font-semibold mono">
              GANA $200 DIARIOS CON IA DESDE TU CELULAR
            </h2>
            
            <div className="matrix-card p-6 inline-block">
              <p className="text-xl text-green-300 font-medium mono">
                MÉTODO EXCLUSIVO ADAPTADO • SOLO{' '}
                <span className="text-green-400 font-bold text-2xl">$6.99</span>
              </p>
              </div>
          </motion.div>

          {/* Personalized Benefits Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {[
              {
                icon: '⚡',
                title: `${getUserTimeText(userData.answers['free-time'])}`,
                desc: 'OPTIMIZADO PARA TI'
              },
              {
                icon: '🎓',
                title: `${getAILevelText(userData.answers['ai-knowledge'])}`,
                desc: 'DOMINIO GARANTIZADO'
              },
              {
                icon: '🎯',
                title: `${getMotivationText(userData.answers['motivation'])}`,
                desc: 'RESULTADOS EXPLOSIVOS'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="matrix-card p-4"
              >
                <div className="text-3xl mb-2">{benefit.icon}</div>
                <h3 className="text-green-400 font-semibold text-sm mb-1 mono">{benefit.title}</h3>
                <p className="text-green-300 text-xs mono">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="pt-8"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href={utmManager.addUTMsToUrl("https://pay.speedsellx.com/688958DCDF9ED")}
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full max-w-md mx-auto h-16 text-xl font-bold matrix-button relative overflow-hidden"
                onClick={() => {
                  trackingEvents.ctaClick('Main CTA', 'Hero Section');
                  trackingEvents.initiateCheckout(6.99);
                }}
              >
                <motion.div
                  className="flex items-center space-x-3"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span>🚀</span>
                  <span>¡QUIERO DOMINAR LA IA AHORA - $6.99!</span>
                  <span>⚡</span>
                </motion.div>

                {/* Pulsing effect */}
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-lg"
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </a>
            </motion.div>

            <motion.p 
              className="text-green-300 text-sm mt-4 mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              Descarga inmediata • Garantía 30 días • Soporte en español
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Helper functions for personalization
const getUserTimeText = (freeTime: string) => {
  switch (freeTime) {
    case 'little': return 'PLAN EXPRESS';
    case 'some': return 'PLAN ACELERADO';
    case 'lots': return 'PLAN ÉLITE';
    default: return 'PLAN PERSONALIZADO';
  }
};

const getAILevelText = (aiKnowledge: string) => {
  switch (aiKnowledge) {
    case 'curious': return 'INICIACIÓN TOTAL';
    case 'some': return 'NIVEL INTERMEDIO';
    case 'tools': return 'NIVEL EXPERTO';
    default: return 'NIVEL PERSONALIZADO';
  }
};

const getMotivationText = (motivation: string) => {
  switch (motivation) {
    case 'family-help':
    case 'family-more': return 'LIBERTAD FAMILIAR';
    case 'travel': return 'ESTILO DE VIDA';
    case 'debts': return 'INDEPENDENCIA TOTAL';
    default: return 'ÉXITO GARANTIZADO';
  }
};