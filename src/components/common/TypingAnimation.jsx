import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Typewriter animation that cycles through a list of strings
 */
const TypingAnimation = ({ strings = [], speed = 100, deleteSpeed = 50, pauseDuration = 2000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const animate = useCallback(() => {
    const fullText = strings[currentIndex];

    if (!isDeleting) {
      // Typing
      if (currentText.length < fullText.length) {
        return setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, speed);
      } else {
        // Pause at full text, then start deleting
        return setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    } else {
      // Deleting
      if (currentText.length > 0) {
        return setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length - 1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % strings.length);
      }
    }
  }, [currentText, isDeleting, currentIndex, strings, speed, deleteSpeed, pauseDuration]);

  useEffect(() => {
    const timer = animate();
    return () => clearTimeout(timer);
  }, [animate]);

  return (
    <span className="inline-flex items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentText}
          className="gradient-text font-bold"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
        >
          {currentText}
        </motion.span>
      </AnimatePresence>
      <motion.span
        className="inline-block w-[3px] h-[1em] ml-1 bg-accent-purple rounded-full"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'steps(2)' }}
      />
    </span>
  );
};

export default TypingAnimation;
