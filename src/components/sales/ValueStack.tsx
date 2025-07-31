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
    <section className="py-16 px-6 bg-gradient-to-br from-accent/5 to-primary/5">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Todo lo que obtienes HOY
          </h2>
          <p className="text-muted-foreground">
            Valor total: <span className="line-through">${totalValue}</span>
          </p>
        </div>

        <div className="space-y-3">
          {valueItems.map((item) => (
            <div
              key={item.id}
              className={`bg-card border border-border rounded-2xl transition-all duration-300 cursor-pointer ${
                expandedItem === item.id ? 'shadow-strong' : 'shadow-soft hover:shadow-strong'
              }`}
              onClick={() => handleItemClick(item.id)}
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <span className="text-2xl">{item.emoji}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-primary">{item.value}</span>
                    <span className={`transition-transform ${
                      expandedItem === item.id ? 'rotate-180' : ''
                    }`}>
                      ↓
                    </span>
                  </div>
                </div>

                {expandedItem === item.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="space-y-2">
                      {item.details.map((detail, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <span className="text-secondary mt-0.5">✓</span>
                          <span className="text-sm text-muted-foreground">{detail}</span>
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
        <div className="mt-8 bg-gradient-to-r from-secondary/10 to-primary/10 border border-secondary/20 rounded-2xl p-6">
          <div className="text-center space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Valor total normal:</p>
              <p className="text-2xl line-through text-muted-foreground">${totalValue}</p>
            </div>
            
            <div>
              <p className="text-sm text-secondary font-semibold">Tu precio HOY:</p>
              <p className="text-4xl font-bold text-primary">$6.99</p>
            </div>
            
            <div className="text-center">
              <p className="text-sm font-semibold text-accent">
                Ahorras: ${totalValue - 6.99} (94% OFF)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="w-full btn-primary text-lg font-semibold pulse-grow">
            🔥 Obtener todo por $6.99
          </button>
          
          <p className="text-xs text-muted-foreground mt-3">
            Precio especial válido por tiempo limitado
          </p>
        </div>
      </div>
    </section>
  );
};