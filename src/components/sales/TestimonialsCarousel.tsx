import { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  name: string;
  country: string;
  result: string;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María González',
    country: 'México',
    result: '$287/día',
    text: 'En solo 5 días ya estaba ganando más de $200 diarios. ¡Increíble!',
    avatar: '👩🏻'
  },
  {
    id: 2,
    name: 'Carmen Silva',
    country: 'Colombia',
    result: '$456/día',
    text: 'Pensé que era muy complicado, pero siguiendo la guía fue súper fácil.',
    avatar: '👩🏽'
  },
  {
    id: 3,
    name: 'Ana Rodriguez',
    country: 'Argentina',
    result: '$398/día',
    text: 'Ahora puedo ayudar a mi familia y ahorrar para nuestros sueños.',
    avatar: '👩🏻‍🦱'
  },
  {
    id: 4,
    name: 'Isabel Morales',
    country: 'Perú',
    result: '$234/día',
    text: 'Lo mejor es que funciona desde el celular. ¡Trabajo desde cualquier lugar!',
    avatar: '👩🏾'
  },
  {
    id: 5,
    name: 'Lucia Fernández',
    country: 'Chile',
    result: '$356/día',
    text: 'Mi vida cambió completamente. Ya salí de todas mis deudas.',
    avatar: '👩🏼'
  }
];

export const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 px-6 bg-card">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Lo que dicen nuestras usuarias
          </h2>
          <p className="text-muted-foreground">
            +2,800 mujeres ya cambiaron su vida
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="w-full flex-shrink-0 bg-gradient-to-br from-primary/5 to-secondary/5 border border-border rounded-2xl p-6"
              >
                <div className="text-center space-y-4">
                  {/* Avatar and Info */}
                  <div className="space-y-2">
                    <div className="text-4xl">{testimonial.avatar}</div>
                    <div>
                      <h3 className="font-bold text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.country}</p>
                    </div>
                  </div>

                  {/* Result Badge */}
                  <div className="inline-block bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold">
                    Gana {testimonial.result}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-foreground italic">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Stars */}
                  <div className="flex justify-center space-x-1 text-accent text-lg">
                    {'⭐'.repeat(5)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-2 mt-6">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-primary w-6' 
                  : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="w-full btn-accent text-lg font-semibold">
            ⭐ Únete a ellas - $6.99
          </button>
        </div>
      </div>
    </section>
  );
};