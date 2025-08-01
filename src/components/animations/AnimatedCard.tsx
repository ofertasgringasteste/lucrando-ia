import { motion } from 'framer-motion';
import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { 
  MICRO_INTERACTIONS, 
  QUIZ_ANIMATIONS,
  triggerHapticFeedback, 
  prefersReducedMotion,
  createEntranceAnimation
} from '@/utils/animations';

interface AnimatedCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'quiz' | 'testimonial' | 'value';
  selected?: boolean;
  selectable?: boolean;
  entrance?: 'up' | 'down' | 'left' | 'right' | 'scale';
  delay?: number;
  hapticFeedback?: boolean;
  className?: string;
  onSelect?: () => void;
}

export const AnimatedCard = ({
  children,
  variant = 'default',
  selected = false,
  selectable = false,
  entrance = 'up',
  delay = 0,
  hapticFeedback = true,
  className,
  onSelect,
  onClick,
  ...props
}: AnimatedCardProps) => {
  const baseClasses = "relative rounded-xl border transition-colors cursor-pointer";
  
  const variantClasses = {
    default: "bg-white border-gray-200 hover:border-gray-300 p-4",
    quiz: "bg-white border-gray-200 hover:border-blue-300 p-6 shadow-sm hover:shadow-md",
    testimonial: "bg-white border-gray-200 p-6 shadow-sm",
    value: "bg-gradient-to-br from-white to-gray-50 border-gray-200 p-6 shadow-sm"
  };

  const selectedClasses = {
    default: "border-blue-500 bg-blue-50",
    quiz: "border-blue-500 bg-blue-50 shadow-lg",
    testimonial: "border-blue-500 bg-blue-50",
    value: "border-blue-500 bg-blue-50"
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (selectable && hapticFeedback) {
      triggerHapticFeedback(30);
    }
    onSelect?.();
    onClick?.(e);
  };

  // Create entrance animation based on type
  const entranceAnimation = entrance === 'scale' 
    ? {
        initial: { scale: 0.8, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.8, opacity: 0 }
      }
    : createEntranceAnimation(entrance as any);

  const cardVariants = {
    ...entranceAnimation,
    hover: prefersReducedMotion() ? {} : {
      ...MICRO_INTERACTIONS.cardHover,
      transition: { duration: 0.2, delay: 0 }
    },
    tap: prefersReducedMotion() ? {} : {
      scale: 0.98,
      transition: { duration: 0.1 }
    },
    selected: selected && !prefersReducedMotion() ? QUIZ_ANIMATIONS.answerSelection.selected : {},
    unselected: !selected && !prefersReducedMotion() ? QUIZ_ANIMATIONS.answerSelection.unselected : {}
  };

  return (
    <motion.div
      className={cn(
        baseClasses,
        variantClasses[variant],
        selected && selectedClasses[variant],
        !selectable && "cursor-default",
        className
      )}
      variants={cardVariants}
      initial="initial"
      animate={[
        "animate",
        selected ? "selected" : "unselected"
      ]}
      whileHover={selectable ? "hover" : undefined}
      whileTap={selectable ? "tap" : undefined}
      exit="exit"
      transition={{
        duration: 0.3,
        delay,
        ease: "easeOut"
      }}
      onClick={handleClick}
      {...props}
    >
      {/* Selection indicator */}
      {selectable && selected && (
        <motion.div
          className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "backOut" }}
        >
          <motion.svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </motion.svg>
        </motion.div>
      )}

      {/* Glow effect for selected state */}
      {selected && !prefersReducedMotion() && (
        <motion.div
          className="absolute inset-0 rounded-xl bg-blue-400 opacity-20 blur-sm -z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {children}
    </motion.div>
  );
};