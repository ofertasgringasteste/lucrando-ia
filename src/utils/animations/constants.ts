// Animation constants and configurations for the interactive funnel

export const ANIMATION_DURATIONS = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.5,
  extra_slow: 0.8,
} as const;

export const EASING_CURVES = {
  easeOut: [0.25, 0.46, 0.45, 0.94],
  easeInOut: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  spring: [0.175, 0.885, 0.32, 1.275],
} as const;

export const MICRO_INTERACTIONS = {
  buttonHover: {
    scale: 1.05,
    transition: { duration: ANIMATION_DURATIONS.fast, ease: EASING_CURVES.easeOut }
  },
  buttonTap: {
    scale: 0.95,
    transition: { duration: ANIMATION_DURATIONS.fast }
  },
  cardHover: {
    y: -4,
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    transition: { duration: ANIMATION_DURATIONS.normal, ease: EASING_CURVES.easeOut }
  },
  glowEffect: {
    boxShadow: [
      "0 0 0 rgba(59, 130, 246, 0)",
      "0 0 20px rgba(59, 130, 246, 0.3)",
      "0 0 0 rgba(59, 130, 246, 0)"
    ],
    transition: { duration: 2, repeat: Infinity }
  },
  pulseButton: {
    scale: [1, 1.05, 1],
    transition: { duration: 2, repeat: Infinity, ease: EASING_CURVES.easeInOut }
  },
  checkmarkAnimation: {
    scale: [0, 1.2, 1],
    opacity: [0, 1, 1],
    transition: { duration: ANIMATION_DURATIONS.slow, ease: EASING_CURVES.bounce }
  }
} as const;

export const PAGE_TRANSITIONS = {
  slideInRight: {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
    transition: { duration: ANIMATION_DURATIONS.normal, ease: EASING_CURVES.easeInOut }
  },
  fadeInUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 },
    transition: { duration: ANIMATION_DURATIONS.normal, ease: EASING_CURVES.easeOut }
  },
  scaleIn: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
    transition: { duration: ANIMATION_DURATIONS.normal, ease: EASING_CURVES.spring }
  }
} as const;

export const LOADING_ANIMATIONS = {
  spinner: {
    rotate: 360,
    transition: { duration: 1, repeat: Infinity, ease: "linear" }
  },
  dots: {
    scale: [1, 1.2, 1],
    opacity: [0.5, 1, 0.5],
    transition: { duration: 1.5, repeat: Infinity, ease: EASING_CURVES.easeInOut }
  },
  progress: {
    width: ["0%", "100%"],
    transition: { duration: 2, ease: EASING_CURVES.easeInOut }
  }
} as const;

export const CONFETTI_CONFIG = {
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 },
  colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'],
  duration: 3000
} as const;

export const PERFORMANCE_THRESHOLDS = {
  targetFPS: 60,
  minFPS: 30,
  maxLoadTime: 2000, // 2 seconds
  maxInteractionDelay: 100 // 100ms
} as const;

// Specific animations for quiz interactions
export const QUIZ_ANIMATIONS = {
  questionEntry: {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -30, scale: 0.95 },
    transition: { duration: ANIMATION_DURATIONS.normal, ease: EASING_CURVES.easeOut }
  },
  answerSelection: {
    selected: {
      scale: 1.02,
      borderColor: "#3b82f6",
      boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.2)",
      transition: { duration: ANIMATION_DURATIONS.fast }
    },
    unselected: {
      scale: 1,
      borderColor: "#e5e7eb",
      boxShadow: "none",
      transition: { duration: ANIMATION_DURATIONS.fast }
    }
  },
  progressBar: {
    width: "0%",
    transition: { duration: ANIMATION_DURATIONS.slow, ease: EASING_CURVES.easeInOut }
  },
  nameInput: {
    focus: {
      scale: 1.02,
      borderColor: "#3b82f6",
      boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
      transition: { duration: ANIMATION_DURATIONS.fast }
    },
    blur: {
      scale: 1,
      borderColor: "#d1d5db",
      boxShadow: "none",
      transition: { duration: ANIMATION_DURATIONS.fast }
    }
  }
} as const;

// Sales page specific animations
export const SALES_ANIMATIONS = {
  heroEntry: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: ANIMATION_DURATIONS.slow, ease: EASING_CURVES.easeOut }
  },
  testimonialCard: {
    hover: {
      y: -8,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: { duration: ANIMATION_DURATIONS.normal }
    },
    tap: {
      scale: 0.98,
      transition: { duration: ANIMATION_DURATIONS.fast }
    }
  },
  valueStackCard: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    hover: {
      scale: 1.03,
      boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      transition: { duration: ANIMATION_DURATIONS.normal }
    }
  },
  pricingAnimation: {
    oldPrice: {
      scale: [1, 1.1, 1],
      opacity: [1, 0.7, 0.5],
      textDecoration: "line-through",
      transition: { duration: ANIMATION_DURATIONS.slow }
    },
    newPrice: {
      scale: [0.8, 1.2, 1],
      color: ["#ef4444", "#22c55e", "#22c55e"],
      transition: { duration: ANIMATION_DURATIONS.slow, delay: 0.3 }
    }
  }
} as const;

// Mobile-specific touch animations
export const TOUCH_ANIMATIONS = {
  tapFeedback: {
    scale: 0.95,
    transition: { duration: 0.1 }
  },
  swipeThreshold: 50, // pixels
  swipeVelocity: 0.3,
  longPressDelay: 500, // ms
  doubleTapDelay: 300 // ms
} as const;