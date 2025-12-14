import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group hover:border-accent transition-colors duration-300"
    >
      <div className="mb-4">
        <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-2">
          {project.title}
        </h3>
        <p className="text-accent font-semibold">{project.subtitle}</p>
        <p className="text-gray-500 text-sm mt-1">{project.duration}</p>
      </div>

      <ul className="space-y-3 mb-6">
        {project.description.map((desc, idx) => (
          <li key={idx} className="text-gray-700 flex items-start">
            <span className="text-accent mr-2 mt-1">•</span>
            <span>{desc}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
