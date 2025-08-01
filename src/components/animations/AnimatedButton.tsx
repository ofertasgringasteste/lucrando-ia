import { motion } from 'framer-motion';
import { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { 
  MICRO_INTERACTIONS, 
  triggerHapticFeedback, 
  prefersReducedMotion 
} from '@/utils/animations';

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  pulse?: boolean;
  glow?: boolean;
  hapticFeedback?: boolean;
  loading?: boolean;
  className?: string;
}

export const AnimatedButton = ({
  children,
  variant = 'primary',
  size = 'md',
  pulse = false,
  glow = false,
  hapticFeedback = true,
  loading = false,
  className,
  onClick,
  disabled,
  ...props
}: AnimatedButtonProps) => {
  const baseClasses = "relative inline-flex items-center justify-center font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "bg-green-600 text-black hover:bg-green-500 focus:ring-green-500 mono",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500",
    outline: "border-2 border-green-600 text-green-600 hover:bg-green-50 focus:ring-green-500 mono",
    ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500"
  };

  const sizeClasses = {
    sm: "px-3 py-2 text-sm min-h-[36px]",
    md: "px-4 py-3 text-base min-h-[44px]",
    lg: "px-6 py-4 text-lg min-h-[52px]",
    xl: "px-8 py-5 text-xl min-h-[60px]"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (hapticFeedback && !disabled) {
      triggerHapticFeedback(50);
    }
    onClick?.(e);
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: prefersReducedMotion() ? {} : MICRO_INTERACTIONS.buttonHover,
    tap: prefersReducedMotion() ? {} : MICRO_INTERACTIONS.buttonTap,
    ...(pulse && !prefersReducedMotion() && { 
      pulse: MICRO_INTERACTIONS.pulseButton 
    }),
    ...(glow && !prefersReducedMotion() && { 
      glow: MICRO_INTERACTIONS.glowEffect 
    })
  };

  return (
    <motion.button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      animate={[
        pulse && !prefersReducedMotion() ? "pulse" : "",
        glow && !prefersReducedMotion() ? "glow" : ""
      ].filter(Boolean)}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      )}
      
      <motion.span
        className={loading ? "opacity-0" : "opacity-100"}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};