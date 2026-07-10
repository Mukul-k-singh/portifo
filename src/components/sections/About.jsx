import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, stats, education } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import ScrollReveal from '../common/ScrollReveal';
import AnimatedBackground from '../common/AnimatedBackground';
import { fadeIn, staggerContainer, counterAnimation } from '../../animations/variants';

// Animated counter component
const AnimatedCounter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const increment = target / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

const About = () => {
  return (
    <section id="about" className="relative section-padding">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader title="About Me" subtitle="Who I Am" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Photo / Visual */}
          <ScrollReveal direction="right">
            <div className="relative mx-auto lg:mx-0 max-w-md">
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] glass-card">
                <div className="w-full h-full bg-gradient-to-br from-accent-purple/10 via-secondary to-accent-cyan/10 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-8xl mb-4 block">👨‍💻</span>
                    <p className="text-text-muted text-sm">Developer Portrait</p>
                  </div>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent-purple/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-accent-cyan/20 to-transparent" />
              </div>

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 glass-strong px-5 py-3 rounded-2xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="text-center">
                  <span className="text-2xl font-bold gradient-text block font-heading">B.Tech</span>
                  <span className="text-xs text-text-secondary">CS Graduate</span>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Right — Text content */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeIn('up')}>
              <h3 className="text-2xl font-bold font-heading text-text-primary mb-4">
                Building Scalable Web Apps with{' '}
                <span className="gradient-text">Passion & Precision</span>
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
              <p className="text-text-secondary leading-relaxed mb-6">
                I love turning ideas into real-world applications using the MERN stack. 
                With a strong foundation in Data Structures & Algorithms and a passion 
                for backend development, I am eager to contribute to impactful software 
                engineering teams as a fresher.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div className="mb-8" variants={fadeIn('up', 0.1)}>
              <h4 className="text-sm font-semibold text-accent-purple uppercase tracking-wider mb-3">
                Education
              </h4>
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30 border border-card-border"
                >
                  <span className="text-2xl">🎓</span>
                  <div>
                    <p className="text-text-primary font-semibold text-sm">{edu.degree}</p>
                    <p className="text-text-secondary text-sm">{edu.institution}</p>
                    <p className="text-text-muted text-xs">
                      {edu.duration}{edu.gpa ? ` • GPA: ${edu.gpa}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              variants={fadeIn('up', 0.2)}
            >
              {stats.map(({ label, value, suffix }, index) => (
                <motion.div
                  key={label}
                  className="text-center p-4 rounded-xl bg-secondary/30 border border-card-border"
                  variants={counterAnimation}
                >
                  <span className="text-2xl md:text-3xl font-bold gradient-text block font-heading">
                    <AnimatedCounter target={value} suffix={suffix} />
                  </span>
                  <span className="text-text-muted text-xs mt-1 block">{label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
