import { motion } from 'framer-motion';
import { EDUCATION } from '../../utils/constants';

const EducationTimeline = () => {
  return (
    <section className="section-padding bg-white-off">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            My <span className="text-accent">Education</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Academic background and achievements
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative bg-white rounded-2xl p-8 shadow-xl">
            {/* Timeline Dot */}
            <div className="absolute -left-4 top-8 w-8 h-8 bg-accent rounded-full border-4 border-white shadow-lg"></div>
            
            <div className="border-l-4 border-accent pl-8 ml-4">
              <div className="mb-6">
                <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-semibold mb-3">
                  {EDUCATION.duration}
                </span>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {EDUCATION.degree}
                </h3>
                <p className="text-lg font-semibold text-accent mb-1">
                  {EDUCATION.university}
                </p>
                <p className="text-gray-600">
                  📍 {EDUCATION.location}
                </p>
              </div>

              <div className="bg-accent/5 rounded-lg p-6">
                <h4 className="text-lg font-bold text-primary mb-3">Highlights</h4>
                <ul className="space-y-3">
                  {EDUCATION.highlights.map((highlight, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="text-gray-700 flex items-start"
                    >
                      <span className="text-accent mr-3 text-xl">✓</span>
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationTimeline;
