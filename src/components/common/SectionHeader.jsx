import { motion } from 'framer-motion';
import { fadeIn } from '../../animations/variants';

/**
 * Section header with gradient underline and animated subtitle
 */
const SectionHeader = ({ title, subtitle, align = 'center', className = '' }) => {
  const alignmentClasses = {
    center: 'text-center items-center',
    left: 'text-left items-start',
    right: 'text-right items-end',
  };

  return (
    <motion.div
      className={`flex flex-col gap-3 mb-16 ${alignmentClasses[align]} ${className}`}
      variants={fadeIn('up')}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Label tag */}
      <motion.span
        className="inline-flex items-center gap-2 text-sm font-medium text-accent-purple tracking-widest uppercase"
        variants={fadeIn('up', 0.1)}
      >
        <span className="w-8 h-[2px] bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full" />
        {subtitle}
        <span className="w-8 h-[2px] bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full" />
      </motion.span>

      {/* Title */}
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading"
        variants={fadeIn('up', 0.2)}
      >
        <span className="gradient-text">{title}</span>
      </motion.h2>

      {/* Gradient underline */}
      <motion.div
        className="w-20 h-1 rounded-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan mt-2"
        variants={fadeIn('up', 0.3)}
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 80, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      />
    </motion.div>
  );
};

export default SectionHeader;
