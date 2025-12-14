import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaComment, FaPaperPlane } from 'react-icons/fa';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto"
    >
      <h3 className="text-3xl font-bold text-primary mb-6 text-center">
        Send Me a <span className="text-accent">Message</span>
      </h3>

      {/* Name Input */}
      <div className="mb-6">
        <label htmlFor="name" className="block text-primary font-semibold mb-2">
          Your Name
        </label>
        <div className="relative">
          <FaUser className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors duration-300"
            placeholder="John Doe"
          />
        </div>
      </div>

      {/* Email Input */}
      <div className="mb-6">
        <label htmlFor="email" className="block text-primary font-semibold mb-2">
          Your Email
        </label>
        <div className="relative">
          <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors duration-300"
            placeholder="john@example.com"
          />
        </div>
      </div>

      {/* Message Input */}
      <div className="mb-6">
        <label htmlFor="message" className="block text-primary font-semibold mb-2">
          Your Message
        </label>
        <div className="relative">
          <FaComment className="absolute left-4 top-4 text-gray-400" />
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors duration-300 resize-none"
            placeholder="Your message here..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={status === 'sending'}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full py-4 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-2 ${
          status === 'sending'
            ? 'bg-gray-400 cursor-not-allowed'
            : status === 'success'
            ? 'bg-green-500'
            : 'bg-accent hover:bg-accent-dark'
        }`}
      >
        {status === 'sending' ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Sending...</span>
          </>
        ) : status === 'success' ? (
          <span>✓ Message Sent!</span>
        ) : (
          <>
            <FaPaperPlane />
            <span>Send Message</span>
          </>
        )}
      </motion.button>

      {status === 'success' && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-green-600 text-center mt-4"
        >
          Thank you for your message! I'll get back to you soon.
        </motion.p>
      )}
    </motion.form>
  );
};

export default ContactForm;
