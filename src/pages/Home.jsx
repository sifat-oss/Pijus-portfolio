import Hero from '../components/home/Hero';
import Highlights from '../components/home/Highlights';
import SkillsGrid from '../components/skills/SkillsGrid';
import ProjectCard from '../components/projects/ProjectCard';
import AchievementList from '../components/achievements/AchievementList';
import CTA from '../components/home/CTA';
import { PROJECTS } from '../utils/constants';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <>
      <Hero />
      <Highlights />
      <SkillsGrid />
      
      {/* Projects Section */}
      <section id="projects" className="section-padding bg-white-off">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Showcase of my work in Machine Learning and Data Science
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <AchievementList />
      <CTA />
    </>
  );
};

export default Home;
