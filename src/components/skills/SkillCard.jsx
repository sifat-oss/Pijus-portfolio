import { motion } from 'framer-motion';

const SkillCard = ({ skill, category, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      className="bg-white border-2 border-accent/20 rounded-lg px-6 py-3 shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <span className="text-primary font-medium">{skill}</span>
    </motion.div>
  );
};

export default SkillCard;
