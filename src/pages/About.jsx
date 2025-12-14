import { motion } from 'framer-motion';
import AboutSection from '../components/about/AboutSection';
import SkillsGrid from '../components/skills/SkillsGrid';
import EducationTimeline from '../components/education/EducationTimeline';
import AchievementList from '../components/achievements/AchievementList';
import { PERSONAL_INFO } from '../utils/constants';

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            About <span className="text-accent">Me</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Passionate {PERSONAL_INFO.title} dedicated to leveraging technology 
            to solve complex problems and create innovative solutions.
          </motion.p>
        </div>
      </section>

      <AboutSection />
      <SkillsGrid />
      <EducationTimeline />
      <AchievementList />
    </div>
  );
};

export default About;
