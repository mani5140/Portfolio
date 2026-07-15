import { motion } from 'framer-motion';
import { FiMail, FiSend } from 'react-icons/fi';
import AnimatedSection from '../ui/AnimatedSection';
import { personalInfo } from '../../data/portfolio';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-accent font-mono text-sm mb-4">04. What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-light mb-6">
            Get In Touch
          </h2>
          <p className="text-slate text-lg leading-relaxed mb-10">
            I'm currently open to new opportunities and would love to hear from you.
            Whether you have a project in mind, want to collaborate, or just want to say
            hello — my inbox is always open.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group flex items-center gap-2 px-8 py-4 border border-accent text-accent font-mono text-sm rounded-lg hover:bg-accent/10 transition-all duration-300"
            >
              <FiMail className="group-hover:rotate-12 transition-transform" />
              Say Hello
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-accent/10 text-accent font-mono text-sm rounded-lg hover:bg-accent/20 transition-all duration-300"
            >
              <FiSend />
              Connect on LinkedIn
            </a>
          </div>
        </AnimatedSection>

        {/* Email display */}
        <AnimatedSection delay={0.4}>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-block mt-8 text-slate font-mono text-sm hover:text-accent transition-colors"
          >
            {personalInfo.email}
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
