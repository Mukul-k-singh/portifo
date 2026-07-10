import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import { fadeIn } from '../../animations/variants';
import { getInitials } from '../../utils/helpers';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className="relative section-padding">
      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeader title="Client Testimonials" subtitle="What They Say" />

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 200, damping: 30 }}
              className="glass-card rounded-2xl p-8 md:p-12 text-center"
            >
              {/* Quote icon */}
              <FaQuoteLeft className="text-3xl text-accent-purple/30 mx-auto mb-6" />

              {/* Testimonial text */}
              <p className="text-text-secondary text-lg md:text-xl leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-amber-400 text-sm" />
                ))}
              </div>

              {/* Avatar + Info */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
                  <span className="text-white font-bold font-heading text-lg">
                    {getInitials(testimonial.name)}
                  </span>
                </div>
                <div className="text-left">
                  <h4 className="text-text-primary font-semibold">{testimonial.name}</h4>
                  <p className="text-text-muted text-sm">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="w-10 h-10 rounded-xl bg-secondary/50 border border-card-border flex items-center justify-center text-text-secondary hover:text-accent-purple hover:border-accent-purple/30 transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft size={14} />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    index === current
                      ? 'w-6 bg-gradient-to-r from-accent-purple to-accent-cyan'
                      : 'bg-text-muted/30 hover:bg-text-muted/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              className="w-10 h-10 rounded-xl bg-secondary/50 border border-card-border flex items-center justify-center text-text-secondary hover:text-accent-purple hover:border-accent-purple/30 transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next testimonial"
            >
              <FaChevronRight size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
