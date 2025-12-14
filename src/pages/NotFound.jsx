import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-white-off to-accent/5 pt-20">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 Text */}
          <h1 className="text-9xl md:text-[200px] font-bold text-primary mb-4">
            4<span className="text-accent">0</span>4
          </h1>
          
          {/* Error Message */}
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Page Not Found
          </h2>
          
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist. 
            It might have been moved or deleted.
          </p>

          {/* Back to Home Button */}
          <Link
            to="/"
            className="inline-flex items-center space-x-2 btn-primary"
          >
            <FaHome />
            <span>Back to Home</span>
          </Link>

          {/* Decorative Elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mt-12"
          >
            <div className="text-8xl">🔍</div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
