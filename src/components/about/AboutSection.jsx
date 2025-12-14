import { motion } from 'framer-motion';
import { PROFILE, EDUCATION } from '../../utils/constants';

const AboutSection = () => {
  return (
    <section className="section-padding bg-white-off">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-[400px] bg-gradient-to-br from-accent to-primary rounded-2xl shadow-2xl flex items-center justify-center">
              <div className="text-white text-center p-8">
                <div className="text-8xl mb-4">🎓</div>
                <h3 className="text-3xl font-bold">Top 5%</h3>
                <p className="text-xl">of the batch</p>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About <span className="text-accent">Me</span>
            </h2>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {PROFILE}
            </p>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-4">Education</h3>
              <div className="border-l-4 border-accent pl-6">
                <h4 className="text-xl font-semibold text-primary">
                  {EDUCATION.degree}
                </h4>
                <p className="text-accent font-medium mb-2">
                  {EDUCATION.university}
                </p>
                <p className="text-gray-600 mb-3">
                  📍 {EDUCATION.location} | 📅 {EDUCATION.duration}
                </p>
                <ul className="space-y-2">
                  {EDUCATION.highlights.map((highlight, index) => (
                    <li key={index} className="text-gray-700 flex items-start">
                      <span className="text-accent mr-2">✓</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
