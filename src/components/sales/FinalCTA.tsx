import { useState, useEffect } from 'react';

interface FinalCTAProps {
  userName: string;
}

export const FinalCTA = ({ userName }: FinalCTAProps) => {
  const [currentCount, setCurrentCount] = useState(2847);
  const [timeLeft, setTimeLeft] = useState(23 * 60 + 47); // 23:47 in seconds

  useEffect(() => {
    // Animate counter
    const countTimer = setInterval(() => {
      setCurrentCount(prev => prev + Math.floor(Math.random() * 2));
    }, 5000);

    // Countdown timer
    const countdownTimer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          return 23 * 60 + 59; // Reset to 23:59
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(countTimer);
      clearInterval(countdownTimer);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="max-w-md mx-auto">
        {/* Urgency Header */}
        <div className="text-center mb-8">
          <div className="bg-accent/20 border border-accent/30 rounded-2xl p-4 mb-6">
            <h2 className="text-xl font-bold text-accent-foreground mb-2">
              ⏰ Oferta por tiempo limitado
            </h2>
            <div className="text-2xl font-bold text-accent">
              {formatTime(timeLeft)}
            </div>
            <p className="text-sm text-accent-foreground">
              Después vuelve al precio normal ($97)
            </p>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-4">
            {currentCount.toLocaleString()} mujeres ya tienen su guía
          </h3>
          <p className="text-xl text-primary font-semibold">
            ¿Serás la próxima, {userName}?
          </p>
        </div>

        {/* Social Proof Ticker */}
        <div className="bg-card border border-border rounded-2xl p-4 mb-8 overflow-hidden">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Últimas compras:</p>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>María (México)</span>
                <span className="text-secondary">hace 2 min</span>
              </div>
              <div className="flex justify-between">
                <span>Carmen (Colombia)</span>
                <span className="text-secondary">hace 5 min</span>
              </div>
              <div className="flex justify-between">
                <span>Ana (Argentina)</span>
                <span className="text-secondary">hace 8 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main CTA */}
        <div className="space-y-6">
          <button className="w-full btn-primary text-xl font-bold py-6 pulse-grow">
            💎 SÍ, QUIERO CAMBIAR MI VIDA - $6.99
          </button>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-2xl mb-1">⚡</div>
              <div className="text-xs font-semibold">Acceso inmediato</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-2xl mb-1">🛡️</div>
              <div className="text-xs font-semibold">Garantía 30 días</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-2xl mb-1">🔒</div>
              <div className="text-xs font-semibold">Pago 100% seguro</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-2xl mb-1">🇪🇸</div>
              <div className="text-xs font-semibold">Soporte español</div>
            </div>
          </div>

          {/* Risk Reversal */}
          <div className="bg-secondary/10 border border-secondary/20 rounded-2xl p-6 text-center">
            <h4 className="font-bold text-secondary mb-2">
              🛡️ Garantía sin riesgo
            </h4>
            <p className="text-sm text-muted-foreground">
              Si en 30 días no estás ganando al menos $200/día, 
              te devolvemos cada centavo. Sin preguntas.
            </p>
          </div>

          {/* Final emotional appeal */}
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">
              {userName}, imagínate en 30 días...
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span>Ganando $200+ diarios desde tu celular</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span>Ayudando a tu familia económicamente</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-secondary">✓</span>
                <span>Sin jefe, sin horarios, con libertad total</span>
              </div>
            </div>

            <p className="text-lg font-semibold text-primary">
              Todo esto puede ser tuyo por menos de lo que gastas en un café. 
            </p>
          </div>

          {/* Final CTA */}
          <button className="w-full btn-secondary text-lg font-semibold">
            👆 ¡SÍ! Quiero empezar HOY mismo
          </button>

          <p className="text-xs text-center text-muted-foreground">
            Solo quedan {Math.floor(Math.random() * 15) + 5} espacios disponibles hoy
          </p>
        </div>
      </div>
    </section>
  );
};