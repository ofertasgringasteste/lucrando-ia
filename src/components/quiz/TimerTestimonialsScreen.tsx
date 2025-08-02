import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TimerTestimonialsScreenProps {
  onComplete: () => void;
}

const TimerTestimonialsScreen = ({ onComplete }: TimerTestimonialsScreenProps) => {
  const [currentTimer, setCurrentTimer] = useState(0);
  const [timerValue, setTimerValue] = useState(3);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const timers = [
    { label: "Analizando compatibilidad", duration: 3 },
    { label: "Verificando disponibilidad", duration: 3 },
    { label: "Confirmando acceso", duration: 2 }
  ];

  const testimonials = [
    {
      name: "María G.",
      country: "Colombia",
      amount: "$420",
      text: "En 2 meses ya estoy ganando con IA. ¡Increíble!",
      avatar: "/testimonials/mulher1.jpg"
    },
    {
      name: "Carlos R.",
      country: "México", 
      amount: "$580",
      text: "Trabajo 1 hora al día y genero más que mi empleo.",
      avatar: "/testimonials/homem1.jpg"
    },
    {
      name: "Ana L.",
      country: "Perú",
      amount: "$350",
      text: "Comencé sin saber nada de IA. Ahora es mi ingreso principal.",
      avatar: "/testimonials/mulher2.jpg"
    },
    {
      name: "Roberto M.",
      country: "Chile",
      amount: "$670",
      text: "La mejor inversión que hice. Ya recuperé todo y más.",
      avatar: "/testimonials/homem2.jpg"
    },
    {
      name: "Lucia S.",
      country: "Argentina",
      amount: "$480",
      text: "Mis hijos ya no preguntan si podemos comprar algo.",
      avatar: "/testimonials/mulher3.jpg"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimerValue(prev => {
        if (prev <= 1) {
          // Move to next timer
          if (currentTimer < timers.length - 1) {
            setCurrentTimer(currentTimer + 1);
            return timers[currentTimer + 1].duration;
          } else {
            // All timers completed
            clearInterval(timer);
            setTimeout(() => onComplete(), 500);
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentTimer, timers, onComplete]);

  // Rotate testimonials
  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 1500);

    return () => clearInterval(testimonialTimer);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-emerald-500/5"></div>
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        {/* Main Timers */}
        <div className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-emerald-400 mb-8"
          >
            Verificando tu elegibilidad...
          </motion.h1>

          <div className="space-y-4">
            {timers.map((timer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`matrix-card-clean p-4 ${
                  index === currentTimer ? 'border-emerald-400' : 
                  index < currentTimer ? 'border-emerald-600' : 'border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-medium ${
                    index === currentTimer ? 'text-emerald-400' : 
                    index < currentTimer ? 'text-emerald-600' : 'text-gray-400'
                  }`}>
                    {timer.label}
                  </span>
                  
                  <div className="flex items-center space-x-3">
                    {index < currentTimer ? (
                      <span className="text-emerald-400 text-xl">✅</span>
                    ) : index === currentTimer ? (
                      <motion.div
                        key={timerValue}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        className="text-2xl font-bold text-emerald-400 bg-emerald-400/20 rounded-full w-12 h-12 flex items-center justify-center"
                      >
                        {timerValue}
                      </motion.div>
                    ) : (
                      <div className="w-12 h-12 border-2 border-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-gray-600">⏳</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="matrix-card-clean p-6"
        >
          <h3 className="text-xl font-bold text-emerald-400 mb-6">
            Personas como tú ya están ganando:
          </h3>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-emerald-400/50 mx-auto mb-3">
                <img 
                  src={testimonials[currentTestimonial].avatar} 
                  alt={testimonials[currentTestimonial].name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h4 className="text-lg font-bold text-white mb-1">
                {testimonials[currentTestimonial].name}
              </h4>
              
              <p className="text-emerald-400 mb-3">
                {testimonials[currentTestimonial].country} • {testimonials[currentTestimonial].amount}/mes
              </p>
              
              <p className="text-gray-300 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Testimonials Indicators */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === currentTestimonial ? 'bg-emerald-400' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Loading Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 flex justify-center space-x-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="w-3 h-3 bg-emerald-400 rounded-full"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TimerTestimonialsScreen;