import { motion } from 'framer-motion';
import { fadeIn } from '../../animations/variants';

/**
 * Wrapper component that reveals children on scroll into viewport
 * Uses Framer Motion's whileInView for performance
 */
const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  once = true,
  amount = 0.2,
}) => {
  return (
    <motion.div
      className={className}
      variants={fadeIn(direction, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
