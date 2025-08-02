import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePerformance } from '@/hooks/usePerformance';
import { trackingEvents, utmManager } from '@/utils/tracking';

interface FinalCTAProps {
  userName: string;
}

export const FinalCTA = ({ userName }: FinalCTAProps) => {
  const [timeLeft, setTimeLeft] = useState(1847); // 30:47 minutos
  const [currentCount, setCurrentCount] = useState(2847);
  const [recentPurchases, setRecentPurchases] = useState(0);
  const [showUrgency, setShowUrgency] = useState(false);
  
  const { shouldReduceAnimations } = usePerformance();

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    // Show urgency after 10 seconds
    const urgencyTimer = setTimeout(() => setShowUrgency(true), 10000);

    return () => {
      clearInterval(timer);
      clearTimeout(urgencyTimer);
    };
  }, []);

  // Simular compras en tiempo real
  useEffect(() => {
    const purchaseTimer = setInterval(() => {
      setCurrentCount(prev => prev + Math.floor(Math.random() * 3) + 1);
      setRecentPurchases(prev => prev + 1);
    }, 8000);

    return () => clearInterval(purchaseTimer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const liveNotifications = [
    { name: "María L.", location: "México", time: "hace 1 min", earnings: "$247" },
    { name: "Carmen R.", location: "Colombia", time: "hace 3 min", earnings: "$189" },
    { name: "Ana S.", location: "Argentina", time: "hace 4 min", earnings: "$312" },
    { name: "Lucia M.", location: "España", time: "hace 6 min", earnings: "$278" },
    { name: "Rosa P.", location: "Chile", time: "hace 8 min", earnings: "$156" },
  ];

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
      
      {/* Urgent background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10"
          animate={shouldReduceAnimations ? {} : { opacity: [0.1, 0.3, 0.1] }}
          transition={shouldReduceAnimations ? {} : { duration: 2, repeat: Infinity }}
        />
        {!shouldReduceAnimations && [...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-green-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        
        {/* Clean Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="title-clean mb-4">
            Última oportunidad
          </h2>
          <p className="subtitle-clean">
            Precio especial de lanzamiento por tiempo limitado
          </p>
        </motion.div>

        {/* Clean Timer */}
        <div className="matrix-card-clean text-center mb-8">
          <h3 className="text-emerald-400 text-lg font-semibold mb-4">
            ⏰ Tiempo restante para esta oferta:
          </h3>
          <motion.div
            animate={shouldReduceAnimations ? {} : { scale: [1, 1.02, 1] }}
            transition={shouldReduceAnimations ? {} : { duration: 2, repeat: Infinity }}
            className="text-3xl font-bold text-white mb-4"
          >
            {formatTime(timeLeft)}
          </motion.div>
          <p className="text-gray-400">
            Después el precio vuelve a $197
          </p>
        </div>

        {/* Contador de personas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-green-600 border border-green-400 rounded-xl p-4 mb-6 text-center"
        >
          <h3 className="text-white font-bold text-lg mb-2">
            🔥 {currentCount.toLocaleString()} MUJERES YA ESTÁN GANANDO
          </h3>
          <motion.p 
            key={recentPurchases}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-green-100 font-semibold"
          >
            +{recentPurchases} compraron en los últimos 10 minutos
          </motion.p>
        </motion.div>

        {/* Notificaciones en vivo */}
        <div className="bg-black border border-green-400/30 rounded-xl p-4 mb-6">
          <div className="text-green-400 font-mono text-sm font-bold mb-3 flex items-center">
            <motion.div
              animate={shouldReduceAnimations ? {} : { opacity: [0.5, 1, 0.5] }}
              transition={shouldReduceAnimations ? {} : { duration: 1, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full mr-2"
            />
            COMPRAS EN VIVO - GANANDO HOY:
          </div>
          <div className="space-y-2">
            {liveNotifications.slice(0, 3).map((notification, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between items-center text-xs bg-green-500/10 p-2 rounded"
              >
                <div className="text-white">
                  <span className="font-semibold">{notification.name}</span>
                  <span className="text-green-300 ml-1">({notification.location})</span>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold">{notification.earnings}</div>
                  <div className="text-green-300">{notification.time}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* PROMESA AGRESIVA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-yellow-600 to-orange-600 border-2 border-yellow-400 rounded-2xl p-6 mb-6 text-center"
        >
          <h2 className="text-white font-bold text-xl mb-3">
            💎 GARANTÍA EXTREMA DE RESULTADOS
          </h2>
          <div className="space-y-2 text-white">
            <p className="font-bold text-lg">✅ GANAS $200+ EN 24 HORAS</p>
            <p className="font-bold text-lg">✅ O TE DEVOLVEMOS 200% DEL DINERO</p>
            <p className="text-yellow-100 text-sm">
              {userName}, esto es MÁS que una garantía - es una PROMESA PERSONAL
            </p>
          </div>
        </motion.div>

        {/* Clean Main CTA */}
        <motion.div
          whileHover={shouldReduceAnimations ? {} : { scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mb-8"
        >
          <a 
            href={utmManager.addUTMsToUrl("https://pay.speedsellx.com/688958DCDF9ED")}
            target="_blank" 
            rel="noopener noreferrer"
            className="matrix-button-clean w-full text-xl py-6 font-semibold block text-center"
            onClick={() => {
              trackingEvents.ctaClick('Main Purchase', 'Final CTA');
              trackingEvents.initiateCheckout(6.99);
            }}
          >
            <span className="flex items-center justify-center space-x-2">
              <span>💰</span>
              <span>Sí, quiero acceder por</span>
              <span className="price-highlight">$6.99</span>
            </span>
          </a>
          
          <p className="text-center text-gray-400 text-sm mt-4">
            ✓ Acceso inmediato ✓ Garantía 30 días ✓ Soporte incluido
          </p>
        </motion.div>

        {/* Clean Benefits List */}
        <div className="feature-list-clean mb-8">
          <h3 className="text-emerald-400 font-semibold mb-6 text-center text-lg">
            Lo que obtienes al acceder hoy:
          </h3>
          {[
            { icon: "💰", text: "Tu primer pago en las próximas 24 horas" },
            { icon: "🤖", text: "Sistema automatizado que trabaja 24/7" },
            { icon: "📈", text: "5 flujos de ingresos diferentes activados" },
            { icon: "📱", text: "Soporte directo por WhatsApp" },
            { icon: "🎁", text: "Bonus: Lista de 47 IAs que pagan diario" }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="feature-item-clean"
            >
              <span className="feature-icon">{benefit.icon}</span>
              <span className="text-gray-300">{benefit.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Clean Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="matrix-card-clean mb-8"
        >
          <h4 className="text-white font-semibold text-center mb-6">
            📱 Resultados reales de nuestras usuarias:
          </h4>
          <div className="space-y-4">
            {[
              { quote: "Seguí el paso a paso y gané $180 en mi primer día. ¡Increíble!", author: "Carmen, 29 años" },
              { quote: "$247 en menos de 16 horas. Esto funciona de verdad", author: "Ana, 34 años" },
              { quote: "Ya recuperé la inversión + $156 extra. ¡Es real!", author: "María, 28 años" }
            ].map((testimonial, index) => (
              <div key={index} className="bg-emerald-500/10 p-4 rounded-lg border-l-3 border-l-emerald-400">
                <p className="text-gray-300 text-sm mb-2">"{testimonial.quote}"</p>
                <p className="text-emerald-400 text-xs">- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Clean Guarantees */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { icon: "⚡", text: "Acceso inmediato", subtext: "En 30 segundos" },
            { icon: "💰", text: "Resultados garantizados", subtext: "O reembolso" },
            { icon: "🛡️", text: "Garantía 30 días", subtext: "Sin preguntas" },
            { icon: "📱", text: "Soporte incluido", subtext: "WhatsApp directo" }
          ].map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="matrix-card-clean text-center py-4"
            >
              <div className="text-3xl mb-2">{guarantee.icon}</div>
              <div className="text-emerald-400 text-sm font-semibold">{guarantee.text}</div>
              <div className="text-gray-400 text-xs">{guarantee.subtext}</div>
            </motion.div>
          ))}
        </div>

        {/* Final Clean CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <a
            href={utmManager.addUTMsToUrl("https://pay.speedsellx.com/688958DCDF9ED")}
            target="_blank" 
            rel="noopener noreferrer"
            className="matrix-button-clean w-full text-lg py-5 font-semibold block mb-6"
            onClick={() => {
              trackingEvents.ctaClick('Final CTA', 'Final CTA');
              trackingEvents.initiateCheckout(6.99);
            }}
          >
            <span className="flex items-center justify-center space-x-2">
              <span>🚀</span>
              <span>Acceder ahora por</span>
              <span className="price-highlight">$6.99</span>
            </span>
          </a>

          <div className="space-y-2 text-sm text-gray-400">
            <p>✓ Pago 100% seguro ✓ Garantía 30 días ✓ Resultados garantizados</p>
            <p className="text-emerald-400">
              Tu decisión para cambiar tu vida está a un click de distancia, {userName}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};