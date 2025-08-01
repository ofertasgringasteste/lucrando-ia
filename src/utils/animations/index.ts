// Animation utilities and helpers

import { PERFORMANCE_THRESHOLDS, ANIMATION_DURATIONS, EASING_CURVES } from './constants';

export * from './constants';

// Re-export existing animation utilities
export * from './constants';

// Performance monitoring for animations
export class PerformanceMonitor {
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 60;
  private loadStartTime = performance.now();
  private interactionTimes: number[] = [];

  public measureFPS(): number {
    const now = performance.now();
    const delta = now - this.lastTime;
    
    if (delta >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / delta);
      this.frameCount = 0;
      this.lastTime = now;
    }
    
    this.frameCount++;
    return this.fps;
  }

  public shouldReduceAnimations(): boolean {
    return this.fps < PERFORMANCE_THRESHOLDS.minFPS;
  }

  public getPerformanceLevel(): 'high' | 'medium' | 'low' {
    if (this.fps >= PERFORMANCE_THRESHOLDS.targetFPS) return 'high';
    if (this.fps >= PERFORMANCE_THRESHOLDS.minFPS) return 'medium';
    return 'low';
  }

  public measureLoadTime(): number {
    return performance.now() - this.loadStartTime;
  }

  public trackInteraction(startTime: number): void {
    const interactionTime = performance.now() - startTime;
    this.interactionTimes.push(interactionTime);
    
    // Keep only last 10 interactions
    if (this.interactionTimes.length > 10) {
      this.interactionTimes.shift();
    }
  }

  public getAverageInteractionTime(): number {
    if (this.interactionTimes.length === 0) return 0;
    return this.interactionTimes.reduce((a, b) => a + b, 0) / this.interactionTimes.length;
  }

  public getPerformanceReport(): {
    fps: number;
    loadTime: number;
    avgInteractionTime: number;
    performanceLevel: string;
    recommendations: string[];
  } {
    const recommendations = [];
    
    if (this.fps < PERFORMANCE_THRESHOLDS.minFPS) {
      recommendations.push('Reduce animation complexity');
    }
    
    if (this.measureLoadTime() > PERFORMANCE_THRESHOLDS.maxLoadTime) {
      recommendations.push('Optimize asset loading');
    }
    
    if (this.getAverageInteractionTime() > PERFORMANCE_THRESHOLDS.maxInteractionDelay) {
      recommendations.push('Optimize interaction handlers');
    }

    return {
      fps: this.fps,
      loadTime: this.measureLoadTime(),
      avgInteractionTime: this.getAverageInteractionTime(),
      performanceLevel: this.getPerformanceLevel(),
      recommendations
    };
  }
}

// Utility to check if user prefers reduced motion
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Adaptive animation duration based on performance
export const getAdaptiveDuration = (baseDuration: number): number => {
  if (prefersReducedMotion()) return 0.01;
  
  const monitor = new PerformanceMonitor();
  const performanceLevel = monitor.getPerformanceLevel();
  
  switch (performanceLevel) {
    case 'low':
      return baseDuration * 0.5; // Reduce animation duration by 50%
    case 'medium':
      return baseDuration * 0.75; // Reduce by 25%
    default:
      return baseDuration;
  }
};

// Utility to create staggered animations
export const createStaggeredAnimation = (
  baseAnimation: any,
  staggerDelay: number = 0.1
) => {
  return {
    ...baseAnimation,
    transition: {
      ...baseAnimation.transition,
      staggerChildren: staggerDelay,
      delayChildren: 0.1
    }
  };
};

// Utility for touch-friendly animations
export const createTouchAnimation = (scale: number = 0.95) => ({
  whileTap: { scale },
  transition: { duration: 0.1 }
});

// Utility to create responsive animations based on screen size
export const createResponsiveAnimation = (
  mobileAnimation: any,
  desktopAnimation: any
) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return isMobile ? mobileAnimation : desktopAnimation;
};

// Confetti animation utility
export const triggerConfetti = () => {
  // This will be implemented when we add the confetti library
  console.log('🎉 Confetti animation triggered!');
};

// Vibration utility for mobile devices
export const triggerHapticFeedback = (pattern: number | number[] = 50) => {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
};

// Animation timing utilities
export const createTimingFunction = (
  duration: number,
  easing: keyof typeof EASING_CURVES = 'easeOut'
) => ({
  duration: getAdaptiveDuration(duration),
  ease: EASING_CURVES[easing]
});

// Utility to create sequential animations
export const createSequentialAnimation = (
  animations: any[],
  baseDelay: number = 0.1
) => {
  return animations.map((animation, index) => ({
    ...animation,
    transition: {
      ...animation.transition,
      delay: baseDelay * index
    }
  }));
};

// Utility for creating entrance animations based on direction
export const createEntranceAnimation = (
  direction: 'up' | 'down' | 'left' | 'right' = 'up',
  distance: number = 30
) => {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance }
  };

  return {
    initial: { opacity: 0, ...directions[direction] },
    animate: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, ...directions[direction] },
    transition: createTimingFunction(ANIMATION_DURATIONS.normal)
  };
};

// Utility for creating loading states
export const createLoadingAnimation = (type: 'spinner' | 'dots' | 'pulse' = 'spinner') => {
  const animations = {
    spinner: {
      rotate: 360,
      transition: { duration: 1, repeat: Infinity, ease: 'linear' }
    },
    dots: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 0.5],
      transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
    },
    pulse: {
      scale: [1, 1.05, 1],
      opacity: [0.7, 1, 0.7],
      transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
    }
  };

  return animations[type];
};