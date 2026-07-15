import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-navy-600/30">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">
        {/* Mobile social links */}
        <div className="flex gap-6 md:hidden">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-slate hover:text-accent transition-colors"
            aria-label="Email"
          >
            <FiMail size={18} />
          </a>
        </div>

        <p className="text-slate/60 font-mono text-xs text-center">
          Designed & Built by{' '}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 transition-colors"
          >
            Garapati Srimanikanta
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
