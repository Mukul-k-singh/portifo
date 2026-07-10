import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import { HiChevronDoubleDown } from 'react-icons/hi';
import { personalInfo, socialLinks } from '../../constants/data';
import AnimatedBackground from '../common/AnimatedBackground';
import TypingAnimation from '../common/TypingAnimation';
import Button from '../common/Button';
import { fadeIn, staggerContainer } from '../../animations/variants';
import { scrollToSection } from '../../utils/helpers';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <AnimatedBackground variant="hero" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Greeting */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-purple/10 border border-accent-purple/20 mb-6"
              variants={fadeIn('down', 0.1)}
            >
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-text-secondary font-medium">
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-4"
              variants={fadeIn('up', 0.2)}
            >
              Hi, I'm{' '}
              <span className="gradient-text">{personalInfo.firstName}</span>
              <br />
              <span className="text-text-primary">{personalInfo.lastName}</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              className="text-xl sm:text-2xl md:text-3xl mb-6 h-10"
              variants={fadeIn('up', 0.3)}
            >
              <TypingAnimation strings={personalInfo.roles} />
            </motion.div>

            {/* Bio */}
            <motion.p
              className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
              variants={fadeIn('up', 0.4)}
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
              variants={fadeIn('up', 0.5)}
            >
              <Button
                variant="primary"
                size="lg"
                icon={<FaDownload />}
                href={personalInfo.resumeUrl}
              >
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<FaArrowRight />}
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-4"
              variants={fadeIn('up', 0.6)}
            >
              {socialLinks.map(({ name, icon: Icon, url }) => (
                <motion.a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-secondary/60 border border-card-border flex items-center justify-center text-text-secondary hover:text-accent-purple hover:border-accent-purple/30 hover:bg-accent-purple/5 transition-all duration-300"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={name}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — Developer Photo / Avatar */}
          <motion.div
            className="flex-shrink-0"
            variants={fadeIn('left', 0.3)}
          >
            <div className="relative">
              {/* Glowing ring */}
              <motion.div
                className="absolute -inset-4 rounded-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan opacity-20 blur-2xl"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.15, 0.25, 0.15],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Avatar container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden gradient-border">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-accent-purple/20 via-secondary to-accent-cyan/20 flex items-center justify-center">
                  <span className="text-7xl sm:text-8xl font-bold gradient-text font-heading">
                    {personalInfo.firstName[0]}{personalInfo.lastName[0]}
                  </span>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -top-2 -right-2 glass px-3 py-1.5 rounded-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-sm font-semibold gradient-text">React ⚛️</span>
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -left-2 glass px-3 py-1.5 rounded-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <span className="text-sm font-semibold gradient-text">Node.js 🟢</span>
              </motion.div>

              <motion.div
                className="absolute top-1/2 -right-8 glass px-3 py-1.5 rounded-xl"
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <span className="text-sm font-semibold gradient-text">AWS ☁️</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll down indicator */}
      <motion.button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent-purple transition-colors cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down"
      >
        <HiChevronDoubleDown size={28} />
      </motion.button>
    </section>
  );
};

export default Hero;
