import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { NAVIGATION, PERSONAL_INFO } from '../../utils/constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold">
            <span className="text-primary">{PERSONAL_INFO.name.split(' ')[0]}</span>
            <span className="text-accent">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-accent'
                    : 'text-primary hover:text-accent'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="btn-primary text-sm"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-primary text-2xl z-50"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : '100%' }}
        transition={{ duration: 0.3 }}
        className={`fixed inset-0 bg-primary md:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={toggleMenu}
              className={`text-2xl font-medium transition-colors duration-200 ${
                location.pathname === item.path
                  ? 'text-accent'
                  : 'text-white hover:text-accent'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="btn-primary"
            onClick={toggleMenu}
          >
            Hire Me
          </a>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
