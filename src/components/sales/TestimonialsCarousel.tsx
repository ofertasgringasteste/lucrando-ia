import { useState, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  earnings: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rosa M.",
    location: "México",
    text: "Soy madre soltera con 2 hijos. Con solo 30 minutos al día logré $180 diarios. ¡Mi vida cambió completamente!",
    earnings: "$180/día",
    avatar: "👩🏻‍💼",
    rating: 5
  },
  {
    id: 2,
    name: "Carmen L.",
    location: "Colombia", 
    text: "No sabía nada de IA. En 2 semanas ya estaba ganando $150 diarios trabajando desde casa. ¡Increíble!",
    earnings: "$150/día",
    avatar: "👩🏽‍💻",
    rating: 5
  },
  {
    id: 3,
    name: "Ana G.",
    location: "España",
    text: "Después de estar sin trabajo, esto me salvó. $200 diarios constantes y tiempo para mi familia.",
    earnings: "$200/día", 
    avatar: "👩🏼‍🔬",
    rating: 5
  },
  {
    id: 4,
    name: "María S.",
    location: "Argentina",
    text: "Pensé que era imposible. Ahora pago todas mis deudas y ahorro para mi casa. ¡Gracias!",
    earnings: "$175/día",
    avatar: "👩🏻‍🎓",
    rating: 5
  },
  {
    id: 5,
    name: "Laura P.",
    location: "Chile",
    text: "Mi esposo no me creía. Cuando vio mi primer pago de $5,400 en un mes se quedó sin palabras.",
    earnings: "$220/día",
    avatar: "👩🏽‍💼",
    rating: 5
  }
];

export const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    const swipeThreshold = 100;
    
    if (info.offset.x > swipeThreshold) {
      // Swipe right - previous
      setCurrentIndex(prev => 
        prev === 0 ? testimonials.length - 1 : prev - 1
      );
    } else if (info.offset.x < -swipeThreshold) {
      // Swipe left - next
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex(prev => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="py-16 px-6 bg-black relative overflow-hidden">
      {/* Matrix Background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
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
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-4 mono">
            Mujeres como tú ya lo lograron 🌟
          </h2>
          <p className="text-lg text-green-300 mono">
            Historias reales de éxito en español
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Carousel */}
          <div className="overflow-hidden rounded-3xl">
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-2"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  whileDrag={{ scale: 0.95 }}
                >
                  <div className="matrix-card p-6 md:p-8 mx-auto max-w-lg">
                    
                    {/* Rating Stars */}
                    <div className="flex items-center justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="w-5 h-5 text-green-400 fill-current" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <motion.blockquote 
                      className="text-lg md:text-xl text-green-300 mb-6 leading-relaxed text-center italic mono"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      "{testimonial.text}"
                    </motion.blockquote>

                    {/* User Info */}
                    <div className="flex items-center justify-center space-x-4 mb-4">
                      <motion.div 
                        className="text-4xl"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        {testimonial.avatar}
                      </motion.div>
                      
                      <div className="text-center">
                        <h4 className="font-semibold text-green-400 text-lg mono">
                          {testimonial.name}
                        </h4>
                        <p className="text-green-300 text-sm mono">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>

                    {/* Earnings Badge */}
                    <motion.div 
                      className="text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                      <span className="inline-block bg-green-400 text-black px-4 py-2 rounded-full font-bold text-lg shadow-lg mono">
                        💰 {testimonial.earnings}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows (Desktop) */}
          <div className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-green-400/20 backdrop-blur-sm rounded-full border border-green-400/40 flex items-center justify-center text-green-300 hover:text-green-400 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-green-400/20 backdrop-blur-sm rounded-full border border-green-400/40 flex items-center justify-center text-green-300 hover:text-green-400 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-green-400 w-8'
                    : 'bg-green-400/30 hover:bg-green-400/60'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
              />
            ))}
          </div>

          {/* Swipe Instruction (Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="md:hidden text-center mt-6"
          >
            <p className="text-sm text-green-300 flex items-center justify-center space-x-2 mono">
              <span>👆</span>
              <span>Desliza para ver más historias</span>
            </p>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto"
        >
          {[
            { number: "2,847", label: "Mujeres exitosas" },
            { number: "$180", label: "Promedio diario" },
            { number: "24-48h", label: "Primeros resultados" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center matrix-card p-4"
            >
              <motion.div 
                className="text-2xl font-bold text-green-400 mono"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-sm text-green-300 mono">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};