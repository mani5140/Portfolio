import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { experience } from '../../data/portfolio';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg">02.</span>
            Where I've Worked
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="flex flex-col md:flex-row gap-0 md:gap-8">
            {/* Tab Buttons */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-navy-600 mb-8 md:mb-0 min-w-max md:min-w-[180px]">
              {experience.map((exp, i) => (
                <button
                  key={exp.company}
                  onClick={() => setActiveTab(i)}
                  className={`px-5 py-3 text-sm font-mono text-left whitespace-nowrap transition-all relative ${
                    activeTab === i
                      ? 'text-accent bg-accent/5'
                      : 'text-slate hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  {exp.company}
                  {activeTab === i && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 md:bottom-auto md:left-0 left-0 right-0 md:right-auto h-0.5 md:h-full md:w-0.5 bg-accent md:top-0"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 min-h-[320px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl text-slate-light font-semibold">
                    {experience[activeTab].role}{' '}
                    <span className="text-accent">
                      @ {experience[activeTab].company}
                    </span>
                  </h3>
                  <p className="text-slate font-mono text-sm mt-1 mb-6">
                    {experience[activeTab].period} · {experience[activeTab].location}
                  </p>
                  <ul className="space-y-4">
                    {experience[activeTab].highlights.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-3 text-slate text-sm leading-relaxed"
                      >
                        <span className="text-accent mt-1.5 shrink-0">▹</span>
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Experience;
