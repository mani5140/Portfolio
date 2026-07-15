import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import AnimatedSection from '../ui/AnimatedSection';
import { projects } from '../../data/portfolio';

const ProjectCard = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative group"
    >
      <div className="glass-card p-6 md:p-8 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <FiFolder className="text-accent text-3xl" />
          <div className="flex gap-3">
            <a
              href="#"
              className="text-slate hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="#"
              className="text-slate hover:text-accent transition-colors"
              aria-label="External Link"
            >
              <FiExternalLink size={20} />
            </a>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-slate-light mb-3 group-hover:text-accent transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-slate text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="space-y-2 mb-6">
          {project.highlights.slice(0, 3).map((point, i) => (
            <li key={i} className="flex gap-2 text-slate text-xs leading-relaxed">
              <span className="text-accent mt-0.5 shrink-0">▹</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-xs font-mono text-accent bg-accent/10 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg">03.</span>
            Things I've Built
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
