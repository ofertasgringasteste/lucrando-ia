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
            Todo lo que obtienes HOY
          </h2>
          <p className="text-green-300 mono">
            Valor total: <span className="line-through">${totalValue}</span>
          </p>
        </div>

        <div className="space-y-3">
          {valueItems.map((item) => (
            <div
              key={item.id}
              className={`matrix-card transition-all duration-300 cursor-pointer ${
                expandedItem === item.id ? 'border-green-400/40' : 'hover:border-green-400/30'
              }`}
              onClick={() => handleItemClick(item.id)}
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <span className="text-2xl">{item.emoji}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-green-400 mono">{item.title}</h3>
                      <p className="text-sm text-green-300 mono">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-green-400 mono">{item.value}</span>
                    <span className={`transition-transform text-green-300 ${
                      expandedItem === item.id ? 'rotate-180' : ''
                    }`}>
                      ↓
                    </span>
                  </div>
                </div>

                {expandedItem === item.id && (
                  <div className="mt-4 pt-4 border-t border-green-400/20">
                    <div className="space-y-2">
                      {item.details.map((detail, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <span className="text-green-400 mt-0.5">✓</span>
                          <span className="text-sm text-green-300 mono">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Price Comparison */}
        <div className="mt-8 bg-green-400/10 border border-green-400/20 rounded-2xl p-6">
          <div className="text-center space-y-4">
            <div>
              <p className="text-sm text-green-300 mono">Valor total normal:</p>
              <p className="text-2xl line-through text-green-300 mono">${totalValue}</p>
            </div>
            
            <div>
              <p className="text-sm text-green-400 font-semibold mono">Tu precio HOY:</p>
              <p className="text-4xl font-bold text-green-400 mono">$6.99</p>
            </div>
            
            <div className="text-center">
              <p className="text-sm font-semibold text-green-400 mono">
                Ahorras: ${totalValue - 6.99} (94% OFF)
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
            🔥 Obtener todo por $6.99
          </a>
          
          <p className="text-xs text-green-300 mt-3 mono">
            Precio especial válido por tiempo limitado
          </p>
        </div>
      </div>
    </section>
  );
};