import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { navLinks } from '../../constants/data';
import useScrollPosition from '../../hooks/useScrollPosition';
import { scrollToSection } from '../../utils/helpers';
import { navVariants, fadeIn, staggerContainer } from '../../animations/variants';

const Navbar = () => {
  const { scrollPosition } = useScrollPosition();
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const isScrolled = scrollPosition > 50;

  // Intersection observer for active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-primary/80 backdrop-blur-xl border-b border-card-border shadow-lg shadow-black/10'
            : 'bg-transparent'
        }`}
        variants={navVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.button
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
                <span className="text-white font-bold text-lg font-heading">M</span>
              </div>
              <span className="text-xl font-bold font-heading text-text-primary hidden sm:block">
                Mukul<span className="gradient-text">.dev</span>
              </span>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(({ id, title }) => (
                <motion.button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300 cursor-pointer ${
                    activeSection === id
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {title}
                  {activeSection === id && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan"
                      layoutId="activeNav"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-accent-purple to-accent-blue rounded-xl hover:shadow-lg hover:shadow-accent-purple/25 transition-all duration-300"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Talk
              </motion.a>

              {/* Mobile menu button */}
              <motion.button
                className="lg:hidden p-2 text-text-secondary hover:text-text-primary rounded-lg cursor-pointer"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle menu"
              >
                {isMobileOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Slide-in menu */}
            <motion.div
              className="fixed top-0 right-0 w-[280px] h-full bg-primary/95 backdrop-blur-xl border-l border-card-border z-50 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col h-full pt-20 px-6">
                <motion.div
                  className="flex flex-col gap-2"
                  variants={staggerContainer(0.08, 0.1)}
                  initial="hidden"
                  animate="visible"
                >
                  {navLinks.map(({ id, title }) => (
                    <motion.button
                      key={id}
                      onClick={() => handleNavClick(id)}
                      className={`text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 cursor-pointer ${
                        activeSection === id
                          ? 'text-text-primary bg-accent-purple/10 border border-accent-purple/20'
                          : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                      }`}
                      variants={fadeIn('right')}
                    >
                      {title}
                    </motion.button>
                  ))}
                </motion.div>

                <motion.a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="mt-6 w-full text-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-accent-purple to-accent-blue rounded-xl"
                  variants={fadeIn('up', 0.4)}
                  initial="hidden"
                  animate="visible"
                >
                  Let's Talk
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
