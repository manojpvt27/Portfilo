import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFilter } from 'react-icons/fa';

// Import local images
import symptosenseImg from '../assets/projects/symptosense.png';
import symptobuddyImg from '../assets/projects/symptobuddy.png';
import zoomcloneImg from '../assets/projects/zoomclone.png';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'AI & ML', 'Full Stack', 'Frontend & Games'];

  const projects = [
    {
      title: 'SymptoSense',
      category: 'AI & ML',
      description: 'An AI-powered non-medical symptom awareness tool designed to evaluate user inputs and cross-reference with medical research data models.',
      image: symptosenseImg,
      tags: ['React', 'Python', 'FastAPI', 'SciKit-Learn', 'Tailwind'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true,
    },
    {
      title: 'Sympto-Buddy-AI',
      category: 'AI & ML',
      description: 'A conversational virtual healthcare assistant that guides users through early stage symptom diagnosis using natural language patterns.',
      image: symptobuddyImg,
      tags: ['React', 'Gemini API', 'Node.js', 'Express', 'Tailwind'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true,
    },
    {
      title: 'Zoom Clone',
      category: 'Full Stack',
      description: 'A real-time video conferencing web app featuring secure multi-peer streaming, active speaker layouts, screen-sharing, and interactive chat rooms.',
      image: zoomcloneImg,
      tags: ['React', 'WebRTC', 'Socket.io', 'Node.js', 'Express'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true,
    },
    {
      title: 'Amazon Clone',
      category: 'Full Stack',
      description: 'A robust e-commerce clone complete with interactive user shopping carts, credit card integrations, and administrative dashboards.',
      fallbackColor: 'from-amber-500/20 to-orange-500/20',
      tags: ['React', 'Redux', 'Node.js', 'Stripe', 'MongoDB'],
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      title: 'Web-Based Chess Game',
      category: 'Frontend & Games',
      description: 'An interactive chess engine written with advanced custom move validation logic, interactive drag-and-drop tiles, and real-time board states.',
      fallbackColor: 'from-slate-500/20 to-zinc-700/20',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Chessboard.js'],
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      title: 'College Website',
      category: 'Full Stack',
      description: 'A centralized portal for student records, class enrollments, syllabus libraries, and department communications logs.',
      fallbackColor: 'from-blue-500/20 to-cyan-500/20',
      tags: ['Bootstrap', 'PHP', 'MySQL', 'Apache', 'jQuery'],
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      title: 'Typing Speed Tester',
      category: 'Frontend & Games',
      description: 'A responsive dashboard displaying user keyboard speeds. Evaluates WPM metrics, error accuracy rates, and generates interactive graphs.',
      fallbackColor: 'from-pink-500/20 to-purple-500/20',
      tags: ['React.js', 'Tailwind CSS', 'Chart.js', 'Local Storage'],
      github: 'https://github.com',
      demo: 'https://demo.com',
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden bg-black/[0.005] dark:bg-white/[0.005]">
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold font-space text-gray-900 dark:text-white"
          >
            My{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3.5 mb-14">
          <div className="flex items-center gap-1 bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-full px-3.5 py-1.5 backdrop-blur-md">
            <FaFilter className="text-gray-400 mr-2" size={12} />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold font-space transition-colors cursor-pointer ${
                  filter === cat
                    ? 'text-white dark:text-indigo-900 font-bold'
                    : 'text-gray-600 dark:text-gray-300 hover:text-indigo-650 dark:hover:text-purple-400'
                }`}
              >
                {filter === cat && (
                  <motion.div
                    layoutId="activeProjTab"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 rounded-full z-[-1]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={proj.title}
                className="rounded-3xl glass-card relative overflow-hidden flex flex-col justify-between group h-full"
              >
                {/* Project Image Frame */}
                <div className="relative h-48 w-full overflow-hidden border-b border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02]">
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${proj.fallbackColor} flex items-center justify-center`}>
                      <span className="text-xl font-bold font-space text-gray-450 dark:text-gray-500 tracking-wider">
                        {proj.title}
                      </span>
                    </div>
                  )}
                  {/* Category overlay */}
                  <span className="absolute top-4 left-4 px-3 py-1 text-2xs font-bold font-space uppercase tracking-wider rounded-full bg-black/60 text-white backdrop-blur-sm">
                    {proj.category}
                  </span>
                </div>

                {/* Project Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-space text-gray-950 dark:text-white mb-2.5">
                      {proj.title}
                    </h3>
                    <p className="text-gray-650 dark:text-gray-400 leading-relaxed text-sm mb-5">
                      {proj.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-lg text-3xs font-semibold font-space bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 text-gray-600 dark:text-gray-450"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center space-x-3.5 pt-4 border-t border-black/5 dark:border-white/5">
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-gray-650 dark:text-gray-300 hover:text-indigo-650 dark:hover:text-purple-400 transition-colors"
                      >
                        <FaGithub size={14} />
                        GitHub
                      </a>
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-gray-650 dark:text-gray-300 hover:text-indigo-650 dark:hover:text-purple-400 transition-colors"
                      >
                        <FaExternalLinkAlt size={12} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
