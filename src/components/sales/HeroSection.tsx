import { UserData } from '@/types/quiz';

interface HeroSectionProps {
  userName: string;
  userData: UserData;
}

export const HeroSection = ({ userName, userData }: HeroSectionProps) => {
  const getPersonalizedBenefit = () => {
    const motivation = userData.answers.motivation;
    
    switch (motivation) {
      case 'family-help':
        return 'Ayuda a tu familia mientras trabajas desde casa';
      case 'family-more':
        return 'Dale a tu familia la vida que merecen';
      case 'travel':
        return 'Viaja sin preocuparte por el dinero';
      case 'debts':
        return 'Sal de deudas y vive tranquila';
      default:
        return 'Cambia tu vida financiera para siempre';
    }
  };

  return (
    <section className="pt-8 pb-16 px-6 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-md mx-auto text-center space-y-8">
        {/* Welcome Header */}
        <div className="space-y-4 fade-in">
          <div className="text-4xl">👋</div>
          <h1 className="text-3xl font-bold text-foreground">
            ¡Hola {userName}!
          </h1>
          <p className="text-lg text-muted-foreground">
            Tu guía personalizada está lista
          </p>
        </div>

        {/* Main Headline */}
        <div className="space-y-4 slide-up">
          <h2 className="text-4xl font-bold text-foreground leading-tight">
            Gana <span className="text-primary">$200 diarios</span> con IA desde tu celular
          </h2>
          
          <p className="text-xl font-semibold text-secondary">
            {getPersonalizedBenefit()}
          </p>
          
          <div className="bg-accent/20 border border-accent/30 rounded-2xl p-4">
            <p className="text-lg font-semibold text-accent-foreground">
              Método adaptado a tu perfil - Solo $6.99
            </p>
          </div>
        </div>

        {/* Personalized Benefits */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-soft space-y-3">
          <h3 className="font-semibold text-foreground">Perfecto para ti porque:</h3>
          
          <div className="space-y-2 text-left">
            {userData.answers['phone-usage'] === 'high' && (
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span className="text-sm">Funciona 100% desde tu celular</span>
              </div>
            )}
            
            {userData.answers['ai-knowledge'] === 'curious' && (
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span className="text-sm">No necesitas experiencia previa</span>
              </div>
            )}
            
            {userData.answers['free-time'] && (
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span className="text-sm">Adaptado a tu tiempo disponible</span>
              </div>
            )}
            
            {userData.answers['ready-to-act'] === 'yes' && (
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span className="text-sm">Resultados inmediatos garantizados</span>
              </div>
            )}
          </div>
        </div>

        {/* Primary CTA */}
        <button className="w-full btn-primary text-lg font-semibold pulse-grow">
          🚀 Quiero mi guía personalizada - $6.99
        </button>

        {/* Trust Indicators */}
        <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <span>⚡</span>
            <span>Acceso inmediato</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>🛡️</span>
            <span>Garantía 30 días</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>🇪🇸</span>
            <span>En español</span>
          </div>
        </div>
      </div>
    </section>
  );
};