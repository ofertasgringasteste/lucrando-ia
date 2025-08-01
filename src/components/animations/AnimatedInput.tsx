import { motion } from 'framer-motion';
import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  QUIZ_ANIMATIONS,
  triggerHapticFeedback, 
  prefersReducedMotion 
} from '@/utils/animations';

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: boolean;
  hapticFeedback?: boolean;
  showCharCount?: boolean;
  maxLength?: number;
  className?: string;
}

export const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(({
  label,
  error,
  success = false,
  hapticFeedback = true,
  showCharCount = false,
  maxLength,
  className,
  onFocus,
  onBlur,
  onChange,
  value,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!value);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    if (hapticFeedback) {
      triggerHapticFeedback(20);
    }
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(!!e.target.value);
    onChange?.(e);
  };

  const baseClasses = "w-full px-4 py-3 text-lg rounded-lg border-2 transition-colors bg-white focus:outline-none";
  
  const stateClasses = {
    default: "border-gray-300 text-gray-900 placeholder-gray-500",
    focused: "border-blue-500 text-gray-900",
    error: "border-red-500 text-gray-900",
    success: "border-green-500 text-gray-900"
  };

  const getCurrentStateClass = () => {
    if (error) return stateClasses.error;
    if (success) return stateClasses.success;
    if (isFocused) return stateClasses.focused;
    return stateClasses.default;
  };

  const inputVariants = {
    initial: { scale: 1 },
    focus: prefersReducedMotion() ? {} : QUIZ_ANIMATIONS.nameInput.focus,
    blur: prefersReducedMotion() ? {} : QUIZ_ANIMATIONS.nameInput.blur,
    error: prefersReducedMotion() ? {} : {
      x: [-2, 2, -2, 2, 0],
      transition: { duration: 0.4 }
    },
    success: prefersReducedMotion() ? {} : {
      scale: [1, 1.02, 1],
      transition: { duration: 0.3 }
    }
  };

  const labelVariants = {
    initial: { 
      y: 0, 
      scale: 1, 
      color: "#6b7280" 
    },
    floating: { 
      y: -28, 
      scale: 0.85, 
      color: isFocused ? "#3b82f6" : "#6b7280",
      transition: { duration: 0.2, ease: "easeOut" }
    }
  };

  const charCount = typeof value === 'string' ? value.length : 0;
  const isOverLimit = maxLength && charCount > maxLength;

  return (
    <div className="relative">
      {/* Input Field */}
      <motion.input
        ref={ref}
        className={cn(
          baseClasses,
          getCurrentStateClass(),
          label && "pt-6",
          className
        )}
        variants={inputVariants}
        initial="initial"
        animate={[
          isFocused ? "focus" : "blur",
          error ? "error" : "",
          success ? "success" : ""
        ].filter(Boolean)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        value={value}
        maxLength={maxLength}
        {...props}
      />

      {/* Floating Label */}
      {label && (
        <motion.label
          className="absolute left-4 top-3 pointer-events-none font-medium"
          variants={labelVariants}
          initial="initial"
          animate={isFocused || hasValue ? "floating" : "initial"}
        >
          {label}
        </motion.label>
      )}

      {/* Success Checkmark */}
      {success && !error && (
        <motion.div
          className="absolute right-3 top-1/2 transform -translate-y-1/2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "backOut" }}
        >
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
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
          </div>
        </motion.div>
      )}

      {/* Error Icon */}
      {error && (
        <motion.div
          className="absolute right-3 top-1/2 transform -translate-y-1/2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "backOut" }}
        >
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </motion.div>
      )}

      {/* Character Count */}
      {showCharCount && maxLength && (
        <motion.div
          className={cn(
            "absolute right-3 bottom-1 text-xs",
            isOverLimit ? "text-red-500" : "text-gray-400"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: isFocused ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {charCount}/{maxLength}
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.p
          className="mt-2 text-sm text-red-600"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {error}
        </motion.p>
      )}

      {/* Focus Ring Effect */}
      {isFocused && !prefersReducedMotion() && (
        <motion.div
          className="absolute inset-0 rounded-lg border-2 border-blue-400 opacity-50 pointer-events-none"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </div>
  );
});