import { motion } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { skills } from '../../data/portfolio';

const About = () => {
  const skillCategories = Object.entries(skills);

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg">01.</span>
            About Me
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-5 gap-12">
          <AnimatedSection className="md:col-span-3 space-y-4">
            <p className="text-slate leading-relaxed">
              I'm a Full-Stack Developer who thrives on building scalable web applications
              and integrating cutting-edge AI capabilities into production systems. My
              journey started with curiosity about how the web works and evolved into a
              passion for crafting elegant solutions to complex problems.
            </p>
            <p className="text-slate leading-relaxed">
              Currently at{' '}
              <span className="text-accent">InfoObjects</span>, I work across the entire
              stack — from designing responsive React interfaces to architecting serverless
              backends on AWS. I specialize in bringing GenAI features to life using
              LangChain, LangGraph, and Amazon Bedrock.
            </p>
            <p className="text-slate leading-relaxed">
              When I'm not coding, I enjoy exploring new AI research papers, contributing
              to open-source, and experimenting with creative side projects.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="md:col-span-2">
            <div className="relative group">
              <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-accent/20 to-blue-500/20 flex items-center justify-center border border-accent/20 overflow-hidden">
                <div className="text-8xl opacity-80">👨‍💻</div>
              </div>
              <div className="absolute inset-0 rounded-xl border-2 border-accent/30 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            </div>
          </AnimatedSection>
        </div>

        {/* Skills Grid */}
        <AnimatedSection delay={0.3} className="mt-16">
          <h3 className="text-xl font-semibold text-slate-light mb-8">
            Technologies I work with
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-5 hover:border-accent/30 transition-colors group"
              >
                <h4 className="text-accent font-mono text-sm mb-3 group-hover:text-accent transition-colors">
                  {category}
                </h4>
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="text-slate text-sm flex items-center gap-2"
                    >
                      <span className="text-accent text-xs">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
