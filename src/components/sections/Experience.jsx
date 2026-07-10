import { motion } from 'framer-motion';
import { experiences } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import AnimatedBackground from '../common/AnimatedBackground';
import { fadeIn, staggerContainer } from '../../animations/variants';

const Experience = () => {
  return (
    <section id="experience" className="relative section-padding">
      <AnimatedBackground />

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeader title="Work Experience" subtitle="My Journey" />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan opacity-30" />

          <motion.div
            className="space-y-12"
            variants={staggerContainer(0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                variants={fadeIn(index % 2 === 0 ? 'right' : 'left')}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan border-4 border-primary"
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  />
                </div>

                {/* Spacer for mobile layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />

                {/* Card */}
                <div className="ml-12 md:ml-0 md:w-[calc(50%-2rem)] glass-card rounded-2xl p-6 group">
                  {/* Duration badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-accent-purple/10 border border-accent-purple/20 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
                    <span className="text-xs font-medium text-accent-purple">{exp.duration}</span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-text-primary mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-accent-cyan text-sm font-medium mb-1">{exp.company}</p>
                  <p className="text-text-muted text-xs mb-4">{exp.location}</p>

                  {/* Description bullets */}
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-text-secondary text-sm leading-relaxed"
                      >
                        <span className="w-1 h-1 rounded-full bg-accent-purple mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-secondary/50 border border-card-border text-xs text-text-muted font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
