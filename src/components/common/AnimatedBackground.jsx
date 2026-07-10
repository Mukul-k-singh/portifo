import { motion } from 'framer-motion';

/**
 * Animated background with floating gradient orbs and grid pattern
 * Used as a section backdrop for visual depth
 */
const AnimatedBackground = ({ variant = 'default' }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-60" />

      {/* Floating gradient orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(145, 94, 255, 0.4) 0%, rgba(79, 70, 229, 0.1) 50%, transparent 70%)',
        }}
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-15"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(79, 70, 229, 0.1) 50%, transparent 70%)',
        }}
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {variant === 'hero' && (
        <>
          <motion.div
            className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full opacity-10"
            style={{
              background:
                'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)',
            }}
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />

          {/* Subtle star particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
              }}
              animate={{
                opacity: [0.1, 0.6, 0.1],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </>
      )}

      {/* Noise texture overlay */}
      <div className="noise absolute inset-0" />
    </div>
  );
};

export default AnimatedBackground;
