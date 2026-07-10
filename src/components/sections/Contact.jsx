import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaMapMarkerAlt, FaEnvelope, FaPhone, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../../constants/data';
import { sendEmail } from '../../services/emailService';
import { validateContactForm } from '../../utils/helpers';
import SectionHeader from '../common/SectionHeader';
import AnimatedBackground from '../common/AnimatedBackground';
import { fadeIn, staggerContainer } from '../../animations/variants';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('sending');

    const result = await sendEmail(formData);

    if (result.success) {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  const inputClasses = (fieldName) =>
    `w-full px-4 py-3 rounded-xl bg-secondary/50 border text-text-primary placeholder-text-muted text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-accent-purple/30 ${
      errors[fieldName]
        ? 'border-error/50 focus:border-error'
        : 'border-card-border focus:border-accent-purple/50'
    }`;

  return (
    <section id="contact" className="relative section-padding">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader title="Get In Touch" subtitle="Contact" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact Form */}
          <motion.div
            variants={fadeIn('right')}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-text-secondary mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={inputClasses('name')}
                />
                {errors.name && (
                  <p className="text-error text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-text-secondary mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={inputClasses('email')}
                />
                {errors.email && (
                  <p className="text-error text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-text-secondary mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry"
                  className={inputClasses('subject')}
                />
                {errors.subject && (
                  <p className="text-error text-xs mt-1">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-text-secondary mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className={`${inputClasses('message')} resize-none`}
                />
                {errors.message && (
                  <p className="text-error text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-semibold text-sm shadow-lg shadow-accent-purple/20 hover:shadow-accent-purple/40 transition-all duration-300 disabled:opacity-60 cursor-pointer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {status === 'sending' ? (
                  <>
                    <div className="loader !w-5 !h-5 !border-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </motion.button>

              {/* Status Messages */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    className="flex items-center gap-2 p-3 rounded-xl bg-success/10 border border-success/20 text-success text-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <FaCheckCircle /> Message sent successfully! I'll get back to you soon.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    className="flex items-center gap-2 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <FaTimesCircle /> Something went wrong. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Right — Contact Info */}
          <motion.div
            className="space-y-6"
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeIn('left')}>
              <h3 className="text-2xl font-bold font-heading text-text-primary mb-2">
                Let's work <span className="gradient-text">together</span>
              </h3>
              <p className="text-text-secondary leading-relaxed mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </motion.div>

            {/* Contact Cards */}
            {[
              {
                icon: FaEnvelope,
                label: 'Email',
                value: personalInfo.email,
                href: `mailto:${personalInfo.email}`,
              },
              {
                icon: FaPhone,
                label: 'Phone',
                value: personalInfo.phone,
                href: `tel:${personalInfo.phone}`,
              },
              {
                icon: FaMapMarkerAlt,
                label: 'Location',
                value: personalInfo.location,
              },
            ].map(({ icon: Icon, label, value, href }, index) => (
              <motion.div
                key={label}
                className="glass-card rounded-2xl p-5 flex items-center gap-4"
                variants={fadeIn('left', index * 0.1)}
                whileHover={{ x: 4 }}
              >
                <div className="w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center text-accent-purple flex-shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-text-muted text-xs uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-text-primary text-sm font-medium hover:text-accent-purple transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-text-primary text-sm font-medium">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div variants={fadeIn('left', 0.3)}>
              <p className="text-text-muted text-sm mb-3">Follow me on</p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ name, icon: Icon, url }) => (
                  <motion.a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-secondary/50 border border-card-border flex items-center justify-center text-text-secondary hover:text-accent-purple hover:border-accent-purple/30 transition-all"
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={name}
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              className="glass-card rounded-2xl overflow-hidden h-48"
              variants={fadeIn('left', 0.4)}
            >
              <div className="w-full h-full bg-gradient-to-br from-secondary via-primary to-secondary flex items-center justify-center">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-accent-purple text-2xl mx-auto mb-2" />
                  <p className="text-text-muted text-sm">{personalInfo.location}</p>
                  <p className="text-text-muted text-xs">Google Map Integration</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
