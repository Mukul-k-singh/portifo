import { motion } from 'framer-motion';
import { FaHeart, FaArrowUp } from 'react-icons/fa';
import { socialLinks, navLinks, personalInfo } from '../../constants/data';
import { scrollToSection } from '../../utils/helpers';
import { fadeIn, staggerContainer } from '../../animations/variants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-secondary/50 border-t border-card-border">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Brand Column */}
          <motion.div className="lg:col-span-1" variants={fadeIn('up')}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
                <span className="text-white font-bold text-lg font-heading">M</span>
              </div>
              <span className="text-xl font-bold font-heading text-text-primary">
                Mukul<span className="gradient-text">.dev</span>
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Building exceptional digital experiences with modern technologies and clean code.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ name, icon: Icon, url }) => (
                <motion.a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-primary/50 border border-card-border flex items-center justify-center text-text-secondary hover:text-accent-purple hover:border-accent-purple/30 transition-all duration-300"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={name}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeIn('up', 0.1)}>
            <h4 className="text-text-primary font-semibold mb-4 font-heading">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.slice(0, 6).map(({ id, title }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className="text-text-secondary hover:text-accent-purple text-sm transition-colors duration-300 cursor-pointer"
                  >
                    {title}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeIn('up', 0.2)}>
            <h4 className="text-text-primary font-semibold mb-4 font-heading">Services</h4>
            <ul className="space-y-2">
              {['Web Development', 'UI/UX Design', 'Cloud Architecture', 'Consulting'].map(
                (service) => (
                  <li key={service}>
                    <span className="text-text-secondary text-sm">{service}</span>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeIn('up', 0.3)}>
            <h4 className="text-text-primary font-semibold mb-4 font-heading">Get In Touch</h4>
            <ul className="space-y-3">
              <li className="text-text-secondary text-sm">{personalInfo.email}</li>
              <li className="text-text-secondary text-sm">{personalInfo.phone}</li>
              <li className="text-text-secondary text-sm">{personalInfo.location}</li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4"
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-text-muted text-sm flex items-center gap-1">
            © {currentYear} {personalInfo.name}. Made with
            <FaHeart className="text-accent-pink text-xs mx-1" />
            All rights reserved.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center text-accent-purple hover:bg-accent-purple/20 transition-all duration-300 cursor-pointer"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <FaArrowUp size={14} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
