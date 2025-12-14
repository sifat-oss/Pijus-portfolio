import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import { SKILLS } from '../../utils/constants';

const SkillsGrid = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Skills & <span className="text-accent">Expertise</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Proficient in a wide range of technologies and tools for data science and machine learning
          </p>
        </motion.div>

        {/* Technical Skills */}
        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-primary mb-6"
          >
            Technical Skills
          </motion.h3>
          <div className="flex flex-wrap gap-4">
            {SKILLS.technical.map((skill, index) => (
              <SkillCard
                key={skill}
                skill={skill}
                category="technical"
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-primary mb-6"
          >
            Tools & Platforms
          </motion.h3>
          <div className="flex flex-wrap gap-4">
            {SKILLS.tools.map((tool, index) => (
              <SkillCard
                key={tool}
                skill={tool}
                category="tools"
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
