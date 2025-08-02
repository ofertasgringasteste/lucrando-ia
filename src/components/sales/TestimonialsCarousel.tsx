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
    avatar: "/testimonials/mulher1.jpg",
    rating: 5
  },
  {
    id: 2,
    name: "Carmen L.",
    location: "Colombia", 
    text: "No sabía nada de IA. En 2 semanas ya estaba ganando $150 diarios trabajando desde casa. ¡Increíble!",
    earnings: "$150/día",
    avatar: "/testimonials/mulher2.jpg",
    rating: 5
  },
  {
    id: 3,
    name: "Ana G.",
    location: "España",
    text: "Después de estar sin trabajo, esto me salvó. $200 diarios constantes y tiempo para mi familia.",
    earnings: "$200/día", 
    avatar: "/testimonials/mulher3.jpg",
    rating: 5
  },
  {
    id: 4,
    name: "María S.",
    location: "Argentina",
    text: "Pensé que era imposible. Ahora pago todas mis deudas y ahorro para mi casa. ¡Gracias!",
    earnings: "$175/día",
    avatar: "/testimonials/mulher1.jpg",
    rating: 5
  },
  {
    id: 5,
    name: "Laura P.",
    location: "Chile",
    text: "Mi esposo no me creía. Cuando vio mi primer pago de $5,400 en un mes se quedó sin palabras.",
    earnings: "$220/día",
    avatar: "/testimonials/mulher2.jpg",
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
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Clean Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="title-clean mb-4">
            Mujeres como tú ya lo lograron
          </h2>
          <p className="subtitle-clean">
            Historias reales de éxito 🌟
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
                  <div className="matrix-card-clean mx-auto max-w-lg">
                    
                    {/* Rating Stars */}
                    <div className="flex items-center justify-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="w-5 h-5 text-emerald-400 fill-current" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <motion.blockquote 
                      className="text-lg text-gray-300 mb-6 leading-relaxed text-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      "{testimonial.text}"
                    </motion.blockquote>

                    {/* User Info */}
                    <div className="flex items-center justify-center space-x-4 mb-6">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-emerald-400/50">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="text-center">
                        <h4 className="font-semibold text-emerald-400 text-lg">
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-400 text-sm">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>

                    {/* Earnings Badge */}
                    <div className="text-center">
                      <div className="price-display-clean">
                        <span>Gana</span>
                        <span className="price-value">{testimonial.earnings}</span>
                      </div>
                    </div>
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
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-500/20 backdrop-blur-sm rounded-full border border-emerald-400/40 flex items-center justify-center text-emerald-300 hover:text-emerald-400 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-500/20 backdrop-blur-sm rounded-full border border-emerald-400/40 flex items-center justify-center text-emerald-300 hover:text-emerald-400 transition-colors z-10"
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
                    ? 'bg-emerald-400 w-8'
                    : 'bg-emerald-400/30 hover:bg-emerald-400/60'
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
            <p className="text-sm text-gray-400 flex items-center justify-center space-x-2">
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
              className="text-center matrix-card-clean"
            >
              <div className="text-2xl font-bold text-emerald-400 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};