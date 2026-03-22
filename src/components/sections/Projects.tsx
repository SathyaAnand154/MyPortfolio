import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';

const PROJECTS = [
  {
    id: 1,
    title: 'AuxPass',
    description: 'A Music Control Platform allowing users to collaboratively manage a playlist in real-time.',
    techStack: ['React', 'Node.js', 'Socket.io', 'Spotify API'],
    features: ['Real-time sync', 'Multi-user queuing', 'Role-based access control'],
    github: 'https://github.com/SathyaAnand154/Aux-Pass',
    live: 'https://auxpass.vercel.app/',
    category: 'Full Stack'
  },
  {
    id: 2,
    title: 'WalkWorthy',
    description: 'Custom Shoe Platform providing users with personalized shoe designs and 3D previews.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    features: ['3D Customizations', 'User Authentication', 'Shopping Cart Integration'],
    github: 'https://github.com/SathyaAnand154/WalkWorthy',
    live: '#',
    category: 'Full Stack'
  },
  {
    id: 3,
    title: 'HydroBot',
    description: 'AI Hydration Assistant that intelligently tracks and reminds users to drink water.',
    techStack: ['Python', 'AI/ML', 'React Native', 'Firebase'],
    features: ['AI Predictions', 'Push Notifications', 'Health Analytics'],
    github: 'https://github.com/SathyaAnand154/Hydrobot',
    live: '#',
    category: 'AI/ML'
  },
  {
    id: 4,
    title: 'YouTube Clone',
    description: 'Responsive video streaming platform frontend mimicking the YouTube user interface.',
    techStack: ['React', 'Tailwind CSS', 'RapidAPI'],
    features: ['Video playback', 'Search functionality', 'Category filtering', 'Responsive Design'],
    github: 'https://github.com/SathyaAnand154/Youtube-Clone',
    live: 'https://ytclone-lilac-rho.vercel.app/',
    category: 'Frontend'
  },
  {
    id: 5,
    title: 'Savora',
    description: 'Savora is a full-stack food ordering web application inspired by Zomato.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
    features: ['User Authentication', 'Restaurant Listings', 'Food Menu', 'Order Placement', 'Payment Integration', 'Responsive Design'],
    github: 'https://github.com/SathyaAnand154/Savora_Pep',
    live: '#',
    category: 'Full Stack'
  },
  {
    id: 6,
    title: 'Portfolio',
    description: 'Responsive video streaming platform frontend mimicking the YouTube user interface.',
    techStack: ['React', 'Tailwind CSS', 'TypeScript'],
    features: ['Responsive Design', 'Smooth Animations', 'Modern UI/UX'],
    github: 'https://github.com/SathyaAnand154/MyPortfolio',
    live: '#',
    category: 'Frontend'
  }
];

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'AI/ML'];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = PROJECTS.filter(p =>
    activeFilter === 'All' ? true : p.category === activeFilter
  );

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Some of my recent work bridging the gap between design and scalable development."
    >
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-10 justify-center md:justify-start">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeFilter === cat
              ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105'
              : 'bg-white/5 border border-white/10 text-textMuted hover:bg-white/10 hover:text-white'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="flex flex-col h-full text-left">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {project.techStack.map(tech => (
                        <span key={tech} className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-textMuted hover:text-white transition-colors">
                      <Github size={22} />
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="text-textMuted hover:text-white transition-colors">
                        <ExternalLink size={22} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-textMuted mb-6 flex-grow">{project.description}</p>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Key Features:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-textMuted">
                    {project.features.map(feature => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};
