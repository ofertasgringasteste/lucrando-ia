import { UserData } from '@/types/quiz';

interface PersonalizationSectionProps {
  userData: UserData;
}

export const PersonalizationSection = ({ userData }: PersonalizationSectionProps) => {
  const getPersonalizedPlan = () => {
    const freeTime = userData.answers['free-time'];
    const aiKnowledge = userData.answers['ai-knowledge'];
    
    const plans = {
      beginner: {
        icon: '🌱',
        title: 'Plan Principiante',
        description: 'Perfecto para empezar desde cero',
        steps: [
          'Configuración inicial en 15 minutos',
          'Primera ganancia en 24-48 horas',
          'Herramientas IA ya configuradas'
        ]
      },
      intermediate: {
        icon: '🚀',
        title: 'Plan Acelerado',
        description: 'Para quien quiere resultados rápidos',
        steps: [
          'Setup avanzado personalizado',
          'Múltiples fuentes de ingresos',
          'Automatización completa'
        ]
      },
      expert: {
        icon: '💎',
        title: 'Plan Experto',
        description: 'Maximiza tu potencial',
        steps: [
          'Estrategias avanzadas de IA',
          'Escalamiento automático',
          'Soporte prioritario 24/7'
        ]
      }
    };

    // Simple logic to assign plan
    if (aiKnowledge === 'curious' || freeTime === 'little') {
      return plans.beginner;
    } else if (freeTime === 'lots') {
      return plans.expert;
    } else {
      return plans.intermediate;
    }
  };

  const personalizedPlan = getPersonalizedPlan();

  return (
    <section className="py-16 px-6 bg-black relative overflow-hidden">
      {/* Matrix Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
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
          </div>
        ))}
      </div>
      
      <div className="max-w-md mx-auto relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-green-400 mb-4 mono">
            ⚡ PLAN ACELERADO OPTIMIZADO PARA TI
          </h2>
          <p className="text-green-300 mono">
            Basado en tu análisis, este es tu método exclusivo:
          </p>
        </div>

        <div className="matrix-card p-6">
          <div className="text-center mb-6">
            <div className="text-4xl mb-2">⚡</div>
            <h3 className="text-xl font-bold text-green-400 mono">
              PLAN ACELERADO
            </h3>
            <p className="text-green-300 mono">
              Perfecto para resultados rápidos
            </p>
          </div>

          <div className="space-y-3">
            {[
              'Setup avanzado personalizado',
              'Múltiples fuentes de ingresos',
              'Automatización completa'
            ].map((step, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-400 text-black rounded-full flex items-center justify-center text-sm font-bold mono">
                  {index + 1}
                </div>
                <span className="text-sm font-medium text-green-300 mono">{step}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-green-400/10 rounded-xl border border-green-400/20">
            <div className="text-center">
              <p className="text-sm font-semibold text-green-400 mb-1 mono">
                Tiempo estimado para $200/día:
              </p>
              <p className="text-lg font-bold text-green-300 mono">
                1-3 días
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a 
            href="https://pay.speedsellx.com/688958DCDF9ED" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full matrix-button text-lg font-semibold py-4 rounded-xl transition-all duration-300 mono"
          >
            💪 Comenzar mi plan ahora - $6.99
          </a>
        </div>
      </div>
    </section>
  );
};