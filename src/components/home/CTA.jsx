import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../../utils/constants';

const CTA = () => {
  return (
    <section className="section-padding bg-gradient-to-r from-primary via-primary-light to-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Work <span className="text-accent">Together</span>
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Have a project in mind? Let's collaborate and create something amazing with the power of Machine Learning and AI.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-dark text-white font-semibold py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </Link>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="bg-white hover:bg-gray-100 text-primary font-semibold py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Send Email
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12 text-gray-300"
          >
            <p className="text-sm">
              📍 {PERSONAL_INFO.location} | 📧 {PERSONAL_INFO.email} | 📱 {PERSONAL_INFO.phone}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
