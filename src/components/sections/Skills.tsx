
import { motion } from 'framer-motion';
import { Section } from '../layout/Section';

const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    skills: ["C/C++", "JavaScript", "Java", "PHP"]
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS"]
  },
  {
    title: "Tools & Platforms",
    skills: ["MongoDB", "MySQL", "GitHub", "Postman", "Figma", "Vercel"]
  },
  {
    title: "Core CS Fundamentals",
    skills: ["DBMS", "Operating Systems", "Computer Networks", "OOP"]
  },
  {
    title: "Soft Skills",
    skills: ["Problem Solving", "Teamwork", "Adaptability", "Communication"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100 }
  }
};

export const Skills = () => {
  return (
    <Section 
      id="skills"
      title="My Skills"
      subtitle="Technologies, tools and concepts I am proficient in."
      className="bg-surface/10"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="glass-card flex flex-col h-full"
          >
            <h3 className="text-xl font-medium text-white mb-6 border-b border-white/10 pb-4">
              {category.title}
            </h3>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-3 mt-auto"
            >
              {category.skills.map(skill => (
                <motion.span
                  key={skill}
                  variants={itemVariants}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-textMuted hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
