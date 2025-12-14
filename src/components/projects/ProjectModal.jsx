import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-2">
                    {project.title}
                  </h2>
                  <p className="text-accent font-semibold">{project.subtitle}</p>
                  <p className="text-gray-500 text-sm mt-1">{project.duration}</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-primary text-2xl"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-4">Project Details</h3>
                <ul className="space-y-4 mb-6">
                  {project.description.map((desc, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-accent mr-2 mt-1 text-xl">•</span>
                      <span className="text-lg">{desc}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-bold text-primary mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
