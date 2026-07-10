import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { certifications } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import { fadeIn, staggerContainer } from '../../animations/variants';

const Certifications = () => {
  return (
    <section id="certifications" className="relative section-padding">
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader title="Certifications" subtitle="Credentials" />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {certifications.map((cert, index) => (
            <motion.a
              key={cert.id}
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-6 text-center group block"
              variants={fadeIn('up', index * 0.1)}
              whileHover={{ y: -8 }}
            >
              {/* Badge */}
              <motion.div
                className="text-4xl mb-4"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
              >
                {cert.badge}
              </motion.div>

              <h3 className="text-sm font-bold font-heading text-text-primary mb-2 group-hover:text-accent-purple transition-colors">
                {cert.title}
              </h3>
              <p className="text-text-muted text-xs mb-1">{cert.issuer}</p>
              <p className="text-text-muted text-xs mb-3">{cert.date}</p>

              <span className="inline-flex items-center gap-1 text-xs text-accent-purple opacity-0 group-hover:opacity-100 transition-opacity">
                View Credential <FaExternalLinkAlt size={10} />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
