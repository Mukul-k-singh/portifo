import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { cardHover } from '../../animations/variants';

/**
 * Glassmorphism card with interactive tilt effect on hover
 */
const GlassCard = ({
  children,
  className = '',
  hover = true,
  glow = false,
  padding = 'p-6',
  ...props
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !hover) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0.5, y: 0.5 });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`glass-card rounded-2xl ${padding} ${className}`}
      variants={hover ? cardHover : undefined}
      initial="rest"
      whileHover="hover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        hover
          ? {
              background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(145, 94, 255, 0.06) 0%, transparent 50%), linear-gradient(135deg, rgba(17, 24, 39, 0.6) 0%, rgba(5, 8, 22, 0.8) 100%)`,
            }
          : undefined
      }
      {...props}
    >
      {/* Glow effect */}
      {glow && (
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent-purple/20 via-accent-blue/20 to-accent-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
      )}
      {children}
    </motion.div>
  );
};

export default GlassCard;
