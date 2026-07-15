import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolio';

const SocialLinks = ({ direction = 'vertical' }) => {
  const links = [
    { icon: <FiGithub />, href: personalInfo.github, label: 'GitHub' },
    { icon: <FiLinkedin />, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: <FiMail />, href: `mailto:${personalInfo.email}`, label: 'Email' },
    { icon: <FiPhone />, href: `tel:${personalInfo.phone}`, label: 'Phone' },
  ];

  return (
    <div
      className={`flex ${
        direction === 'vertical' ? 'flex-col' : 'flex-row'
      } items-center gap-5`}
    >
      {links.map(({ icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="text-slate hover:text-accent hover:-translate-y-1 transition-all duration-300 text-xl"
        >
          {icon}
        </a>
      ))}
      {direction === 'vertical' && (
        <div className="w-px h-24 bg-slate/30 mt-2" />
      )}
    </div>
  );
};

export default SocialLinks;
