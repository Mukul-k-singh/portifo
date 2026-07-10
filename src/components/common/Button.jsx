import { motion } from 'framer-motion';

/**
 * Premium gradient button with ripple effect
 * Variants: primary, secondary, outline, ghost
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  icon,
  className = '',
  ...props
}) => {
  const baseClasses =
    'relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 overflow-hidden cursor-pointer select-none';

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan text-white shadow-lg shadow-accent-purple/25 hover:shadow-accent-purple/40 hover:scale-[1.02] active:scale-[0.98]',
    secondary:
      'bg-secondary text-text-primary border border-card-border hover:border-accent-purple/40 hover:bg-secondary/80',
    outline:
      'bg-transparent text-text-primary border border-accent-purple/30 hover:border-accent-purple hover:bg-accent-purple/10',
    ghost:
      'bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5',
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      whileTap={{ scale: 0.97 }}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      download={href?.endsWith('.pdf') ? true : undefined}
      {...props}
    >
      {/* Shimmer effect on hover */}
      <span className="absolute inset-0 overflow-hidden rounded-xl">
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shimmer" />
      </span>

      {icon && <span className="text-lg">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </MotionComponent>
  );
};

export default Button;
