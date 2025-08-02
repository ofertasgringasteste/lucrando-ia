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
    <section className="min-h-screen bg-black relative overflow-hidden hero-clean">
      {/* Minimalist Background */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="matrix-minimal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `matrixMinimal ${6 + Math.random() * 3}s linear infinite`,
              animationDelay: `${Math.random() * 4}s`
            }}
          >
            {Math.random().toString(2).substr(2, 3)}
          </motion.div>
        ))}
        </div>

      <div className="relative z-10 section-clean">
        <div className="max-w-2xl mx-auto text-center space-y-12">
          
          {/* Clean Personalized Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="text-5xl mb-6">👋</div>
            
            <h1 className="title-clean">
              ¡Hola {userName}!
              <br />
              <span className="text-emerald-400">Tu guía personalizada está lista</span>
            </h1>
          </motion.div>

          {/* Clean Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="subtitle-clean">
              Método personalizado para ganar $200 diarios con IA
            </h2>
            
            <div className="price-display-clean">
              <span>Acceso exclusivo por solo</span>
              <span className="price-value">$6.99</span>
            </div>
          </motion.div>

          {/* Clean Benefits Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="feature-list-clean"
          >
            {[
              {
                icon: '⚡',
                title: 'Plan Personalizado',
                desc: 'Optimizado para tu perfil'
              },
              {
                icon: '🎓',
                title: 'Nivel Adaptado',
                desc: 'Según tu experiencia con IA'
              },
              {
                icon: '🎯',
                title: 'Resultados Garantizados',
                desc: 'Método probado y validado'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="feature-item-clean"
              >
                <span className="feature-icon">{benefit.icon}</span>
                <div>
                  <h3 className="text-emerald-400 font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Clean Main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="pt-8"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <a 
                href={utmManager.addUTMsToUrl("https://pay.speedsellx.com/688958DCDF9ED")}
                target="_blank" 
                rel="noopener noreferrer"
                className="matrix-button-clean w-full max-w-md mx-auto block text-center text-lg font-semibold py-4"
                onClick={() => {
                  trackingEvents.ctaClick('Main CTA', 'Hero Section');
                  trackingEvents.initiateCheckout(6.99);
                }}
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Obtener mi guía por</span>
                  <span className="price-highlight">$6.99</span>
                </span>
              </a>
            </motion.div>

            <motion.p 
              className="text-gray-400 text-sm mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              ✓ Acceso inmediato  ✓ Garantía 30 días  ✓ Soporte en español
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