import { motion } from 'framer-motion';
import { FaBrain, FaChartLine, FaRobot, FaDatabase } from 'react-icons/fa';

const highlights = [
  {
    icon: <FaBrain />,
    title: "Machine Learning",
    description: "Building predictive models and implementing advanced ML algorithms"
  },
  {
    icon: <FaChartLine />,
    title: "Data Analysis",
    description: "Extracting meaningful insights from complex datasets"
  },
  {
    icon: <FaRobot />,
    title: "AI Automation",
    description: "Creating intelligent systems for process automation"
  },
  {
    icon: <FaDatabase />,
    title: "Data Engineering",
    description: "Designing efficient ETL pipelines and data warehouses"
  }
];

const Highlights = () => {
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
            What I <span className="text-accent">Do</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Specializing in cutting-edge technologies to deliver innovative solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="card text-center"
            >
              <div className="text-5xl text-accent mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
