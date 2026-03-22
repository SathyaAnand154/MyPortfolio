
import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-surface/30 py-12 mt-20">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl flex flex-col md:flex-row items-center justify-between">
        <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
          <span className="text-xl font-bold text-white mb-2">Sathya Anand</span>
          <p className="text-textMuted text-sm text-center md:text-left">
            Building scalable web applications and elegant user interfaces.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="https://github.com/SathyaAnand154" target="_blank" rel="noreferrer" className="text-textMuted hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sathya-anand-vinukonda/" target="_blank" rel="noreferrer" className="text-textMuted hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="mailto:sathyaanand2005@gmail.com" className="text-textMuted hover:text-white transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-textMuted/60">
        &copy; {new Date().getFullYear()} Sathya Anand. All rights reserved.
      </div>
    </footer>
  );
};
