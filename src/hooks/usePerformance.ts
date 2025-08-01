import { useState, useEffect, useCallback } from 'react';

interface PerformanceMetrics {
  fps: number;
  isMobile: boolean;
  isLowEnd: boolean;
  connectionSpeed: 'slow' | 'fast' | 'unknown';
  deviceMemory: number;
  shouldReduceAnimations: boolean;
}

export const usePerformance = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    isMobile: false,
    isLowEnd: false,
    connectionSpeed: 'unknown',
    deviceMemory: 4,
    shouldReduceAnimations: false
  });

  const detectDevice = useCallback(() => {
    const isMobile = window.innerWidth <= 768 || 
                    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // @ts-ignore - Navigator memory is not in all browsers
    const deviceMemory = (navigator as any).deviceMemory || 4;
    
    // @ts-ignore - Connection API
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    
    let connectionSpeed: 'slow' | 'fast' | 'unknown' = 'unknown';
    if (connection) {
      // Slow: 2G, slow-2g, 3g
      // Fast: 4g, 5g
      if (['slow-2g', '2g', '3g'].includes(connection.effectiveType)) {
        connectionSpeed = 'slow';
      } else if (['4g', '5g'].includes(connection.effectiveType)) {
        connectionSpeed = 'fast';
      }
    }

    const isLowEnd = deviceMemory <= 2 || connectionSpeed === 'slow';
    const shouldReduceAnimations = isMobile || isLowEnd || 
                                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return {
      isMobile,
      deviceMemory,
      connectionSpeed,
      isLowEnd,
      shouldReduceAnimations
    };
  }, []);

  const measureFPS = useCallback(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const measure = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setMetrics(prev => ({ ...prev, fps }));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measure);
    };
    
    requestAnimationFrame(measure);
  }, []);

  useEffect(() => {
    const deviceMetrics = detectDevice();
    setMetrics(prev => ({ ...prev, ...deviceMetrics }));
    
    // Start FPS monitoring
    measureFPS();

    // Listen for orientation changes
    const handleOrientationChange = () => {
      setTimeout(() => {
        const updatedMetrics = detectDevice();
        setMetrics(prev => ({ ...prev, ...updatedMetrics }));
      }, 500);
    };

    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);

    return () => {
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.removeEventListener('resize', handleOrientationChange);
    };
  }, [detectDevice, measureFPS]);

  const getOptimalAnimationConfig = useCallback((baseConfig: any) => {
    if (metrics.shouldReduceAnimations) {
      return {
        ...baseConfig,
        duration: baseConfig.duration * 0.5,
        ease: "easeOut"
      };
    }

    if (metrics.isLowEnd) {
      return {
        ...baseConfig,
        duration: baseConfig.duration * 0.75
      };
    }

    return baseConfig;
  }, [metrics]);

  const getMatrixParticleCount = useCallback(() => {
    if (metrics.shouldReduceAnimations) return 5;
    if (metrics.isMobile) return 15;
    if (metrics.isLowEnd) return 10;
    return 30;
  }, [metrics]);

  return {
    ...metrics,
    getOptimalAnimationConfig,
    getMatrixParticleCount
  };
}; 