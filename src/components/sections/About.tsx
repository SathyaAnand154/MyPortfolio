
import { motion } from 'framer-motion';
import { Code2, Layout, Database, Wrench } from 'lucide-react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';

export const About = () => {
  return (
    <Section 
      id="about" 
      title="About Me" 
      subtitle="Get to know me better and see what I can do for you."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl transform -rotate-6" />
            <div className="relative glass-card bg-surface/80 p-8 rounded-3xl">
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Passionate Full Stack Developer
              </h3>
              <p className="text-textMuted mb-6 leading-relaxed">
                I am a dedicated software developer with a strong foundation in the 
                <span className="text-white font-medium"> MERN stack</span>. I enjoy 
                transforming complex problems into elegant, user-friendly solutions. 
              </p>
              <p className="text-textMuted mb-6 leading-relaxed">
                Through building various real-world projects, I have developed a keen understanding 
                of scalable web architecture and modern design principles. I approach every challenge 
                with a problem-solving mindset and a high degree of adaptability.
              </p>
              <div className="flex gap-4 mb-4">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-gradient">2+</span>
                  <span className="text-sm text-textMuted">Years Coding</span>
                </div>
                <div className="w-px h-12 bg-white/10 mx-2" />
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-gradient">10+</span>
                  <span className="text-sm text-textMuted">Projects</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card className="p-6">
            <Code2 className="text-primary mb-4" size={32} />
            <h4 className="text-lg font-medium text-white mb-2">Frontend Dev</h4>
            <p className="text-sm text-textMuted">
              Building responsive, accessible interfaces with React and Tailwind CSS.
            </p>
          </Card>
          
          <Card className="p-6">
            <Database className="text-secondary mb-4" size={32} />
            <h4 className="text-lg font-medium text-white mb-2">Backend Dev</h4>
            <p className="text-sm text-textMuted">
              Creating robust APIs and managing databases using Node.js and MongoDB.
            </p>
          </Card>

          <Card className="p-6">
            <Layout className="text-emerald-500 mb-4" size={32} />
            <h4 className="text-lg font-medium text-white mb-2">UI/UX Design</h4>
            <p className="text-sm text-textMuted">
              Designing intuitive and modern interfaces emphasizing user experience.
            </p>
          </Card>

          <Card className="p-6">
            <Wrench className="text-amber-500 mb-4" size={32} />
            <h4 className="text-lg font-medium text-white mb-2">Problem Solving</h4>
            <p className="text-sm text-textMuted">
              Applying core CS concepts and algorithms to optimize solutions.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
};
