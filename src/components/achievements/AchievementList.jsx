import { motion } from 'framer-motion';
import { FaTrophy, FaAward, FaMedal, FaStar } from 'react-icons/fa';
import { ACHIEVEMENTS } from '../../utils/constants';

const icons = [FaTrophy, FaAward, FaMedal, FaStar];

const AchievementList = () => {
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
            Key <span className="text-accent">Achievements</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Milestones and recognitions throughout my journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {ACHIEVEMENTS.map((achievement, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card flex items-start space-x-4"
              >
                <div className="text-4xl text-accent flex-shrink-0">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementList;
