import { motion } from 'framer-motion';
import { services } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import AnimatedBackground from '../common/AnimatedBackground';
import { fadeIn, staggerContainer } from '../../animations/variants';

const Services = () => {
  return (
    <section id="services" className="relative section-padding">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader title="What I Offer" subtitle="Services" />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="glass-card rounded-2xl p-6 group relative overflow-hidden"
              variants={fadeIn('up', index * 0.1)}
              whileHover={{ y: -6 }}
            >
              {/* Gradient border effect on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-[1px] rounded-2xl bg-primary/95" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-purple/20 via-accent-blue/10 to-accent-cyan/20" />
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className="text-4xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {service.icon}
                </motion.div>

                <h3 className="text-lg font-bold font-heading text-text-primary mb-2">
                  {service.title}
                </h3>

                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-1.5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-text-muted text-xs"
                    >
                      <span className="w-1 h-1 rounded-full bg-accent-cyan" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
