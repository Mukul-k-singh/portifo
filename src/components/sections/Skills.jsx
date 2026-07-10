import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import AnimatedBackground from '../common/AnimatedBackground';
import { fadeIn, staggerContainer, progressBar } from '../../animations/variants';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const activeSkills = skillCategories.find((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="relative section-padding">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader title="Skills & Technologies" subtitle="What I Use" />

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map(({ id, title }) => (
            <motion.button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === id
                  ? 'bg-gradient-to-r from-accent-purple to-accent-blue text-white shadow-lg shadow-accent-purple/20'
                  : 'bg-secondary/50 text-text-secondary border border-card-border hover:border-accent-purple/30 hover:text-text-primary'
              }`}
              variants={fadeIn('up')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {title}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
          >
            {activeSkills?.skills.map(({ name, icon: Icon, level, color }, index) => (
              <motion.div
                key={name}
                className="glass-card rounded-2xl p-5 group"
                variants={fadeIn('up', index * 0.05)}
              >
                <div className="flex items-center gap-4 mb-4">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${color}10`,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    <Icon size={22} style={{ color }} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-text-primary font-semibold text-sm">{name}</h4>
                      <span className="text-text-muted text-xs font-mono">{level}%</span>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full h-1.5 bg-secondary/60 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${color}, ${color}88)`,
                        }}
                        variants={progressBar(level, index * 0.05)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
