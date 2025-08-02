import { useState } from 'react';

interface ValueItem {
  id: string;
  title: string;
  description: string;
  value: string;
  emoji: string;
  details: string[];
}

const valueItems: ValueItem[] = [
  {
    id: 'guide',
    title: 'Guía Completa IA Ingresos',
    description: 'Método paso a paso personalizado',
    value: '$97',
    emoji: '📖',
    details: [
      'Manual de 50+ páginas en español',
      'Configuración paso a paso',
      'Screenshots y ejemplos reales',
      'Trucos y secretos profesionales'
    ]
  },
  {
    id: 'tools',
    title: 'Herramientas IA Pre-configuradas',
    description: 'Todo listo para empezar HOY',
    value: '$147',
    emoji: '🛠️',
    details: [
      '10+ herramientas IA ya configuradas',
      'Plantillas personalizadas',
      'Scripts automatizados',
      'Accesos premium incluidos'
    ]
  },
  {
    id: 'support',
    title: 'Soporte Premium 24/7',
    description: 'Ayuda en español cuando la necesites',
    value: '$197',
    emoji: '🎧',
    details: [
      'Chat en vivo 24/7 en español',
      'Grupo privado de Telegram',
      'Sesiones de mentoría grupal',
      'Respuesta en menos de 2 horas'
    ]
  },
  {
    id: 'bonus1',
    title: 'BONUS: Plantillas Premium',
    description: 'Templates listos para usar',
    value: '$67',
    emoji: '🎁',
    details: [
      '50+ plantillas probadas',
      'Diseños optimizados para conversión',
      'Textos persuasivos incluidos',
      'Actualizaciones mensuales'
    ]
  },
  {
    id: 'bonus2',
    title: 'BONUS: Masterclass Exclusiva',
    description: 'Secretos de los top earners',
    value: '$297',
    emoji: '🎯',
    details: [
      'Video de 90 minutos',
      'Estrategias avanzadas',
      'Casos de éxito reales',
      'Q&A con expertos'
    ]
  }
];

export const ValueStack = () => {
  const [expandedItem, setExpandedItem] = useState<string | null>('guide');

  const totalValue = valueItems.reduce((sum, item) => 
    sum + parseInt(item.value.replace('$', '')), 0
  );

  const handleItemClick = (itemId: string) => {
    setExpandedItem(expandedItem === itemId ? null : itemId);
  };

  return (
    <section className="py-16 px-6 bg-gradient-clean relative overflow-hidden">
      {/* Minimalist Background */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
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
          </div>
        ))}
      </div>
      
      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="title-clean mb-6">
            Todo lo que obtienes hoy
          </h2>
          <p className="subtitle-clean">
            Valor normal: <span className="line-through text-gray-500">${totalValue}</span>
          </p>
        </div>

        <div className="space-y-4">
          {valueItems.map((item) => (
            <div
              key={item.id}
              className={`matrix-card-clean transition-all duration-300 cursor-pointer ${
                expandedItem === item.id ? 'border-emerald-400/40' : 'hover:border-emerald-400/30'
              }`}
              onClick={() => handleItemClick(item.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <span className="text-3xl">{item.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-emerald-400 mb-1">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-emerald-400 text-lg">{item.value}</span>
                  <span className={`transition-transform text-emerald-300 ${
                    expandedItem === item.id ? 'rotate-180' : ''
                  }`}>
                    ↓
                  </span>
                </div>
              </div>

              {expandedItem === item.id && (
                <div className="mt-6 pt-6 border-t border-emerald-400/20">
                  <div className="space-y-3">
                    {item.details.map((detail, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <span className="text-emerald-400 mt-1">✓</span>
                        <span className="text-gray-300">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Clean Price Comparison */}
        <div className="mt-12 matrix-card-clean bg-gradient-to-r from-emerald-500/10 to-yellow-500/10 border-emerald-400/30">
          <div className="text-center space-y-6">
            <div>
              <p className="text-gray-400 mb-2">Valor total normal:</p>
              <p className="text-2xl line-through text-gray-500">${totalValue}</p>
            </div>
            
            <div className="price-display-clean mx-auto">
              <span>Tu precio hoy:</span>
              <span className="price-value">$6.99</span>
            </div>
            
            <div className="text-center">
              <p className="text-emerald-400 font-semibold">
                ¡Ahorras ${(totalValue - 6.99).toFixed(2)} (94% descuento)!
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a 
            href="https://pay.speedsellx.com/688958DCDF9ED" 
            target="_blank" 
            rel="noopener noreferrer"
            className="matrix-button-clean w-full py-4 text-lg font-semibold"
          >
            <span className="flex items-center justify-center space-x-2">
              <span>Obtener todo por</span>
              <span className="price-highlight">$6.99</span>
            </span>
          </a>
          
          <p className="text-gray-400 mt-4">
            💎 Oferta especial por tiempo limitado
          </p>
        </div>
      </div>
    </section>
  );
};