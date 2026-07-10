import { motion } from 'framer-motion';
import { FaArrowRight, FaClock } from 'react-icons/fa';
import { blogPosts } from '../../constants/data';
import SectionHeader from '../common/SectionHeader';
import { fadeIn, staggerContainer } from '../../animations/variants';

const Blog = () => {
  return (
    <section id="blog" className="relative section-padding">
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader title="Latest Articles" subtitle="Blog" />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {blogPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.url}
              className="glass-card rounded-2xl overflow-hidden group block"
              variants={fadeIn('up', index * 0.1)}
              whileHover={{ y: -6 }}
            >
              {/* Image placeholder */}
              <div className="h-44 bg-gradient-to-br from-accent-purple/10 via-secondary to-accent-cyan/10 flex items-center justify-center relative overflow-hidden">
                <span className="text-4xl opacity-30">📝</span>
                {/* Category badge */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-accent-purple/20 border border-accent-purple/30 text-xs font-medium text-accent-purple">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-text-muted text-xs mb-3">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-text-muted" />
                  <span className="inline-flex items-center gap-1">
                    <FaClock size={10} /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold font-heading text-text-primary mb-2 group-hover:text-accent-purple transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-2 text-sm text-accent-purple font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Read More <FaArrowRight size={12} />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center mt-12"
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-card-border text-text-secondary hover:text-accent-purple hover:border-accent-purple/30 transition-all text-sm font-medium"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View All Posts <FaArrowRight size={12} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
