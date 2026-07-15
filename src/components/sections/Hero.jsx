import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative px-6"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl"
      >
        <motion.p
          variants={itemVariants}
          className="text-accent font-mono text-sm md:text-base mb-5"
        >
          Hi, my name is
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-slate-light leading-tight"
        >
          {personalInfo.name.split(' ')[0]}{' '}
          <span className="text-gradient">{personalInfo.name.split(' ')[1]}</span>
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-6xl font-bold text-slate mt-2 leading-tight"
        >
          I build things for the web.
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-slate mt-6 max-w-xl text-base md:text-lg leading-relaxed"
        >
          {personalInfo.summary}
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex gap-4 flex-wrap">
          <a
            href="#projects"
            className="group relative px-7 py-3 border border-accent text-accent font-mono text-sm rounded overflow-hidden transition-all hover:bg-accent/10"
          >
            <span className="relative z-10">View My Work</span>
          </a>
          <a
            href="#contact"
            className="px-7 py-3 bg-accent/10 text-accent font-mono text-sm rounded hover:bg-accent/20 transition-all"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border-2 border-slate/40 rounded-full flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-accent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
