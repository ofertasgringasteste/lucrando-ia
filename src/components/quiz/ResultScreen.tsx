import { useEffect, useState } from 'react';
import { QuizResult } from '@/types/quiz';

interface ResultScreenProps {
  result: QuizResult;
  userName: string;
  onViewGuide: () => void;
}

export const ResultScreen = ({ result, userName, onViewGuide }: ResultScreenProps) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animatedProbability, setAnimatedProbability] = useState(0);

  useEffect(() => {
    setShowConfetti(true);
    
    // Animate probability counter
    const timer = setInterval(() => {
      setAnimatedProbability(prev => {
        if (prev >= result.successProbability) {
          clearInterval(timer);
          return result.successProbability;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [result.successProbability]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-secondary/5 to-accent/5">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-secondary/20 animate-pulse" />
        </div>
      )}
      
      <div className="max-w-md w-full text-center space-y-8 bounce-in">
        {/* Success Header */}
        <div className="space-y-4">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-foreground">
            ¡Increíble {userName}!
          </h1>
          <p className="text-xl text-secondary font-semibold">
            Tu perfil: {result.profile} para ganar $200 diarios ✨
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-strong">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="text-2xl">📊</span>
              <span className="text-3xl font-bold text-primary">
                {animatedProbability}%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Probabilidad de éxito
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-2xl p-4 shadow-soft">
              <div className="text-center">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="font-bold text-secondary">{result.timeToResult}</div>
                <div className="text-xs text-muted-foreground">Primer resultado</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4 shadow-soft">
              <div className="text-center">
                <div className="text-2xl mb-1">💰</div>
                <div className="font-bold text-accent">${result.monthlyPotential.toLocaleString()}+</div>
                <div className="text-xs text-muted-foreground">Potencial mensual</div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Preview */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-6">
          <h3 className="font-semibold text-foreground mb-3">Tu guía incluye:</h3>
          <div className="space-y-2 text-left">
            {result.personalizedBenefits.slice(0, 3).map((benefit, index) => (
              <div key={index} className="flex items-start space-x-2 text-sm">
                <span className="text-secondary mt-0.5">✓</span>
                <span className="text-muted-foreground">{benefit}</span>
              </div>
            ))}
            <div className="text-center text-sm text-primary font-medium pt-2">
              + mucho más...
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="space-y-4">
          <button
            onClick={onViewGuide}
            className="w-full btn-primary text-lg font-semibold pulse-grow"
          >
            📖 Ver mi guía personalizada - $6.99
          </button>
          
          <p className="text-xs text-muted-foreground">
            Acceso inmediato • Garantía 30 días • Soporte en español
          </p>
        </div>
      </div>
    </div>
  );
};