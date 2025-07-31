import { useState, useEffect } from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const [count, setCount] = useState(2830);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Hero Title */}
        <div className="space-y-4 bounce-in">
          <h1 className="text-4xl font-bold text-foreground leading-tight">
            ¿Quieres ganar <span className="text-primary">$200 diarios</span> con IA? 
            <span className="ml-2">💰🤖</span>
          </h1>
          
          <p className="text-xl text-muted-foreground font-medium">
            Descubre tu potencial en 90 segundos
          </p>
        </div>

        {/* Social Proof Counter */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <span className="text-2xl">👥</span>
            <span className="text-2xl font-bold text-secondary">
              {count.toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            mujeres ya lo lograron
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="w-full btn-primary text-lg font-semibold pulse-grow"
        >
          ✨ Descubrir mi potencial
        </button>

        {/* Trust Indicators */}
        <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <span>⚡</span>
            <span>Rápido</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>🔒</span>
            <span>Seguro</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>📱</span>
            <span>Mobile</span>
          </div>
        </div>
      </div>
    </div>
  );
};