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
    <section className="py-16 px-6 bg-gradient-to-br from-secondary/5 to-accent/5">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Tu Plan Personalizado
          </h2>
          <p className="text-muted-foreground">
            Basado en tus respuestas, este es el mejor método para ti:
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-strong">
          <div className="text-center mb-6">
            <div className="text-4xl mb-2">{personalizedPlan.icon}</div>
            <h3 className="text-xl font-bold text-foreground">
              {personalizedPlan.title}
            </h3>
            <p className="text-muted-foreground">
              {personalizedPlan.description}
            </p>
          </div>

          <div className="space-y-3">
            {personalizedPlan.steps.map((step, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <span className="text-sm font-medium">{step}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20">
            <div className="text-center">
              <p className="text-sm font-semibold text-primary mb-1">
                Tiempo estimado para $200/día:
              </p>
              <p className="text-lg font-bold text-secondary">
                {userData.answers['ready-to-act'] === 'yes' ? '3-7 días' : '1-2 semanas'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="w-full btn-secondary text-lg font-semibold">
            💪 Comenzar mi plan ahora - $6.99
          </button>
        </div>
      </div>
    </section>
  );
};