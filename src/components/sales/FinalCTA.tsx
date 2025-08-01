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

      <div className="relative z-10 max-w-md mx-auto">
        
        {/* ALERTA CRÍTICA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-600 border-2 border-red-400 rounded-2xl p-4 mb-6 text-center"
        >
          <motion.div
            animate={shouldReduceAnimations ? {} : { scale: [1, 1.1, 1] }}
            transition={shouldReduceAnimations ? {} : { duration: 1, repeat: Infinity }}
            className="text-white font-mono"
          >
            <div className="text-2xl font-bold mb-1">🚨 ALERTA CRÍTICA 🚨</div>
            <div className="text-sm">ÚLTIMAS HORAS - PRECIO MÍNIMO HISTÓRICO</div>
          </motion.div>
        </motion.div>

        {/* Timer de urgencia */}
        <div className="bg-black border-2 border-green-400 rounded-2xl p-6 mb-6 text-center shadow-lg shadow-green-400/20">
          <h2 className="text-green-400 font-mono text-lg font-bold mb-2">
            ⏰ QUEDAN SOLO:
          </h2>
          <motion.div
            animate={shouldReduceAnimations ? {} : { scale: [1, 1.05, 1] }}
            transition={shouldReduceAnimations ? {} : { duration: 0.5, repeat: Infinity }}
            className="text-4xl font-bold text-white mb-2 font-mono"
          >
            {formatTime(timeLeft)}
          </motion.div>
          <p className="text-green-300 text-sm font-mono">
            Para acceder al precio de LANZAMIENTO
          </p>
          <motion.p 
            className="text-red-400 text-xs mt-2 font-mono"
            animate={shouldReduceAnimations ? {} : { opacity: [0.7, 1, 0.7] }}
            transition={shouldReduceAnimations ? {} : { duration: 1, repeat: Infinity }}
          >
            Después vuelve a $197 (precio normal)
          </motion.p>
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

        {/* CTA PRINCIPAL ULTRA AGRESIVO */}
        <motion.div
          whileHover={shouldReduceAnimations ? {} : { scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mb-6"
        >
          <a 
            href={utmManager.addUTMsToUrl("https://pay.speedsellx.com/688958DCDF9ED")}
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full matrix-button text-xl py-6 rounded-2xl font-bold relative overflow-hidden"
            onClick={() => {
              trackingEvents.ctaClick('Main Purchase', 'Final CTA');
              trackingEvents.initiateCheckout(6.99);
            }}
          >
            <motion.div
              animate={shouldReduceAnimations ? {} : { 
                boxShadow: [
                  '0 0 0px rgba(0, 255, 65, 0.5)',
                  '0 0 30px rgba(0, 255, 65, 0.8)',
                  '0 0 0px rgba(0, 255, 65, 0.5)'
                ]
              }}
              transition={shouldReduceAnimations ? {} : { duration: 2, repeat: Infinity }}
              className="flex items-center justify-center space-x-2"
            >
              <span>💰</span>
              <span>SÍ! QUIERO GANAR $200 MAÑANA</span>
              <span>💰</span>
            </motion.div>
            
            {!shouldReduceAnimations && (
              <>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{ opacity: [0, 0.3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: [-100, 400] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ width: "50px" }}
                />
              </>
            )}
          </a>
          
          <motion.p 
            className="text-center text-green-400 font-mono text-lg font-bold mt-2"
            animate={shouldReduceAnimations ? {} : { opacity: [0.7, 1, 0.7] }}
            transition={shouldReduceAnimations ? {} : { duration: 1, repeat: Infinity }}
          >
            SOLO $6.99 - PRECIO DE LANZAMIENTO
          </motion.p>
        </motion.div>

        {/* Beneficios ultra específicos */}
        <div className="bg-black border border-green-400/30 rounded-xl p-4 mb-6">
          <h3 className="text-green-400 font-mono font-bold mb-3 text-center">
            🎯 LO QUE CONSEGUIRÁS EN 24 HORAS:
          </h3>
          <div className="space-y-2">
            {[
              "✅ Tu primer pago de $50-200 MAÑANA MISMO",
              "✅ Sistema funcionando 24/7 (incluso durmiendo)",
              "✅ 5 flujos de ingresos automáticos activados",
              "✅ WhatsApp directo para soporte VIP",
              "✅ BONUS: Lista de 47 IAs que pagan DIARIO"
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-white text-sm flex items-start space-x-2"
              >
                <span className="text-green-400 mt-0.5">•</span>
                <span>{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Prueba social extrema */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
                        className="bg-green-400/10 border border-green-400/30 rounded-xl p-4 mb-6"
        >
          <h4 className="text-white font-bold text-center mb-3">
            📱 MENSAJES DE HOY (RESULTADOS REALES):
          </h4>
          <div className="space-y-3 text-xs">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <p className="text-white">"¡Increíble! Seguí el paso a paso y ya gané $180 en mi primer día. ¡GRACIAS!" - Carmen, 29 años</p>
            </div>
            <div className="bg-green-500/20 p-3 rounded-lg">
              <p className="text-white">"No lo podía creer... $247 en menos de 16 horas. Esto funciona DE VERDAD" - Ana, 34 años</p>
            </div>
            <div className="bg-green-500/20 p-3 rounded-lg">
              <p className="text-white">"Empecé ayer y ya recuperé la inversión + $156 extra. ¡ES REAL!" - María, 28 años</p>
            </div>
          </div>
        </motion.div>

        {/* Garantías agresivas */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { icon: "⚡", text: "Acceso INMEDIATO", subtext: "En 30 segundos" },
            { icon: "💰", text: "Ganas HOY", subtext: "O dinero devuelto" },
            { icon: "🛡️", text: "Garantía 200%", subtext: "Sin preguntas" },
            { icon: "📱", text: "Soporte VIP", subtext: "WhatsApp directo" }
          ].map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-black border border-green-400/30 rounded-xl p-3 text-center"
            >
              <div className="text-2xl mb-1">{guarantee.icon}</div>
              <div className="text-green-400 text-xs font-bold">{guarantee.text}</div>
              <div className="text-green-300 text-xs">{guarantee.subtext}</div>
            </motion.div>
          ))}
        </div>

        {/* Escasez final */}
        <AnimatePresence>
          {showUrgency && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-600 border-2 border-red-400 rounded-xl p-4 mb-6 text-center"
            >
              <motion.p
                animate={shouldReduceAnimations ? {} : { scale: [1, 1.05, 1] }}
                transition={shouldReduceAnimations ? {} : { duration: 0.5, repeat: Infinity }}
                className="text-white font-bold"
              >
                🚨 ÚLTIMO AVISO: Solo quedan {Math.floor(Math.random() * 8) + 3} espacios al precio especial
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA final de pánico */}
        <motion.a
          href={utmManager.addUTMsToUrl("https://pay.speedsellx.com/688958DCDF9ED")}
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={shouldReduceAnimations ? {} : { scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="block w-full bg-red-500 hover:bg-red-400 text-white font-bold text-lg py-5 rounded-2xl border-2 border-red-400 mb-4 relative overflow-hidden mono"
          onClick={() => {
            trackingEvents.ctaClick('Panic Button', 'Final CTA');
            trackingEvents.initiateCheckout(6.99);
          }}
        >
          <motion.div
            animate={shouldReduceAnimations ? {} : { opacity: [0.8, 1, 0.8] }}
            transition={shouldReduceAnimations ? {} : { duration: 1, repeat: Infinity }}
          >
            🔥 NO QUIERO PERDER ESTA OPORTUNIDAD 🔥
          </motion.div>
          
          {!shouldReduceAnimations && (
            <motion.div
              className="absolute inset-0 bg-white/10"
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </motion.a>

        {/* Warning final */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <p className="text-red-400 text-xs font-mono mb-2">
            ⚠️ ADVERTENCIA: Este precio NO volverá a estar disponible
          </p>
          <p className="text-green-300 text-xs">
            Pago 100% seguro • Garantía total • Resultados garantizados
          </p>
          <motion.p
            animate={shouldReduceAnimations ? {} : { opacity: [0.6, 1, 0.6] }}
            transition={shouldReduceAnimations ? {} : { duration: 2, repeat: Infinity }}
            className="text-yellow-400 font-mono text-xs mt-2"
          >
            "La decisión que cambiará tu vida está a UN CLICK de distancia, {userName}"
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};