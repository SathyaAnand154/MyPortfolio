
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Github, Linkedin, ChevronDown } from 'lucide-react';
import { Section } from '../layout/Section';
import heroImage from '../../assets/AnandPP.jpeg';

export const Hero = () => {
  return (
    <Section id="home" className="min-h-screen flex items-center justify-center pt-32">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50" />

      <div className="text-center w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-primary to-purple-500 shadow-xl shadow-primary/20 mx-auto">
            <img 
              src={heroImage} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover border-4 border-background"
              style={{ borderColor: 'var(--background)' }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-block"
        >
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-textMuted inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Available for new opportunities
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
        >
          Hi, I'm <br className="md:hidden" />
          <span className="text-gradient">Vinukonda Sathya Anand Kumar</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-textMuted font-medium mb-8 h-12"
        >
          I am a{' '}
          <span className="text-white">
            <Typewriter
              words={['Full Stack Developer', 'MERN Stack Developer', 'Problem Solver']}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl mx-auto text-textMuted text-lg mb-8 leading-relaxed"
        >
          Building scalable, performant, and elegant web applications. Turning complex problems into simple, beautiful, and intuitive designs.
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="max-w-2xl mx-auto mb-10 text-center relative"
        >
          <div className="absolute -left-4 -top-4 text-4xl text-primary/20">"</div>
          <p className="text-secondary/90 italic text-lg font-medium tracking-wide">
            “Code is like humor. When you have to explain it, it’s bad.”
          </p>
          <footer className="text-sm text-textMuted mt-2 tracking-wider">— Cory House</footer>
          <div className="absolute -right-4 bottom-0 text-4xl text-primary/20">"</div>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a href="#projects" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-indigo-500 text-white font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 text-center">
            View Projects
          </a>
          <a href="#contact" className="w-full sm:w-auto px-8 py-3.5 rounded-full glass hover:bg-white/10 text-white font-medium transition-all hover:scale-105 active:scale-95 text-center">
            Hire Me
          </a>
          <a href="/Anand updatedCV.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-primary/50 text-white hover:bg-primary/10 font-medium transition-all hover:scale-105 active:scale-95 text-center">
            My Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-6 text-textMuted"
        >
          <a href="https://github.com/SathyaAnand154" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-1 transition-all">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/sathya-anand-vinukonda/" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-1 transition-all">
            <Linkedin size={24} />
          </a>
          {/* <a href="mailto:sathyaanand2005@gmail.com" className="hover:text-white hover:-translate-y-1 transition-all">
            <Mail size={24} />
          </a>
          <a href="tel:+919346718332" className="hover:text-white hover:-translate-y-1 transition-all">
            <Phone size={24} />
          </a> */}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, delay: 1.5, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-textMuted hover:text-white"
        >
          <ChevronDown size={32} />
        </motion.a>
      </div>
    </Section>
  );
};
