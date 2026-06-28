import { motion } from 'framer-motion';
import { FaLaptopCode, FaServer, FaDatabase, FaTerminal, FaTools, FaRobot } from 'react-icons/fa';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      icon: <FaLaptopCode className="text-blue-500" size={20} />,
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      color: 'from-blue-500/10 to-indigo-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400'
    },
    {
      category: 'Backend',
      icon: <FaServer className="text-emerald-500" size={20} />,
      skills: ['Node.js', 'Express.js', 'REST APIs'],
      color: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
    },
    {
      category: 'Database',
      icon: <FaDatabase className="text-cyan-500" size={20} />,
      skills: ['MongoDB', 'MySQL'],
      color: 'from-cyan-500/10 to-blue-550/10 border-cyan-500/20 text-cyan-700 dark:text-cyan-400'
    },
    {
      category: 'Programming',
      icon: <FaTerminal className="text-yellow-500" size={20} />,
      skills: ['Python', 'Java'],
      color: 'from-yellow-500/10 to-amber-500/10 border-yellow-500/20 text-yellow-700 dark:text-yellow-400'
    },
    {
      category: 'Tools',
      icon: <FaTools className="text-orange-550" size={20} />,
      skills: ['Git', 'GitHub', 'VS Code', 'Jira'],
      color: 'from-orange-500/10 to-red-500/10 border-orange-500/20 text-orange-700 dark:text-orange-400'
    },
    {
      category: 'AI & Testing',
      icon: <FaRobot className="text-purple-500" size={20} />,
      skills: ['Generative AI', 'Prompt Engineering', 'Software Testing', 'Automation Testing'],
      color: 'from-purple-500/10 to-pink-500/10 border-purple-500/20 text-purple-700 dark:text-purple-400'
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden bg-black/[0.01] dark:bg-white/[0.01]">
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
            Technical{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Skills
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              key={idx}
              className="p-6 rounded-3xl glass-card relative overflow-hidden group"
            >
              {/* Orb Glow Behind Header */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-indigo-500/5 rounded-full blur-xl pointer-events-none group-hover:scale-130 transition-transform" />

              {/* Category Title Header */}
              <div className="flex items-center gap-3.5 mb-6 border-b border-black/5 dark:border-white/5 pb-4">
                <div className="p-2.5 rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold font-space text-gray-950 dark:text-white">
                  {cat.category}
                </h3>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, sIdx) => (
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    key={sIdx}
                    className={`px-3 py-1.5 rounded-2xl text-xs font-semibold font-space border bg-gradient-to-br ${cat.color} cursor-default`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
