import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ui/ParticleBackground';
import SocialLinks from './components/ui/SocialLinks';

function App() {
  return (
    <div className="relative">
      <ParticleBackground />
      <Navbar />

      {/* Fixed left social links (desktop) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed bottom-0 left-8 z-30 hidden md:block"
      >
        <SocialLinks direction="vertical" />
      </motion.div>

      {/* Fixed right email (desktop) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed bottom-0 right-8 z-30 hidden md:flex flex-col items-center gap-5"
      >
        <a
          href="mailto:srimanikantagarapati12@gmail.com"
          className="font-mono text-xs text-slate hover:text-accent transition-colors tracking-widest [writing-mode:vertical-rl]"
        >
          srimanikantagarapati12@gmail.com
        </a>
        <div className="w-px h-24 bg-slate/30" />
      </motion.div>

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
