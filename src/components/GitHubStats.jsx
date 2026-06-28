import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaHistory, FaCodeBranch, FaBookOpen } from 'react-icons/fa';

export default function GitHubStats() {
  // Mock contribution calendar data
  // 52 weeks * 7 days
  const weeks = 24;
  const daysPerWeek = 7;
  const contributionGrid = Array.from({ length: weeks }, () =>
    Array.from({ length: daysPerWeek }, () => {
      const rand = Math.random();
      if (rand < 0.3) return 0; // No commits
      if (rand < 0.6) return 1; // Light purple
      if (rand < 0.8) return 2; // Mid purple
      return 3; // Dark purple/glow
    })
  );

  const stats = [
    { label: 'Commits (2026)', count: '1,420+', icon: <FaHistory className="text-indigo-500" size={16} /> },
    { label: 'Repositories', count: '38', icon: <FaBookOpen className="text-purple-550" size={16} /> },
    { label: 'Stars Earned', count: '145', icon: <FaStar className="text-yellow-500" size={16} /> },
    { label: 'Pull Requests', count: '64', icon: <FaCodeBranch className="text-pink-500" size={16} /> }
  ];

  const topLanguages = [
    { name: 'JavaScript', percentage: 48, color: 'bg-yellow-500' },
    { name: 'React (JSX)', percentage: 32, color: 'bg-blue-500' },
    { name: 'Python', percentage: 12, color: 'bg-indigo-650' },
    { name: 'Java & HTML/CSS', percentage: 8, color: 'bg-orange-550' }
  ];

  return (
    <section id="github-stats" className="py-20 px-6 relative overflow-hidden bg-black/[0.005] dark:bg-white/[0.005]">
      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold font-space text-gray-900 dark:text-white"
          >
            GitHub{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Metrics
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

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contribution Graph - 8 Cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 p-6 sm:p-8 rounded-3xl glass-card border border-black/5 dark:border-white/5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6 border-b border-black/5 dark:border-white/5 pb-4">
                <FaGithub size={22} className="text-gray-950 dark:text-white" />
                <h3 className="text-base sm:text-lg font-bold font-space text-gray-950 dark:text-white">
                  Contributions Calendar
                </h3>
              </div>
              <p className="text-gray-650 dark:text-gray-450 text-sm mb-8 leading-relaxed">
                Mock representation of active development nodes detailing commits, PRs, and review loops pushed to repositories.
              </p>

              {/* Grid Wrapper */}
              <div className="overflow-x-auto pb-4">
                <div className="flex gap-1 min-w-[340px]">
                  {contributionGrid.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1">
                      {week.map((level, dIdx) => {
                        let colorClass = 'bg-black/5 dark:bg-white/5';
                        if (level === 1) colorClass = 'bg-indigo-300 dark:bg-indigo-900/60';
                        if (level === 2) colorClass = 'bg-indigo-500 dark:bg-indigo-700';
                        if (level === 3) colorClass = 'bg-purple-600 dark:bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.3)] animate-pulse';

                        return (
                          <div
                            key={dIdx}
                            className={`w-3.5 h-3.5 rounded-sm ${colorClass} transition-colors duration-300`}
                            title={`Contribution level: ${level}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendar Legend */}
            <div className="flex items-center justify-end gap-1.5 text-3xs font-semibold text-gray-450 font-space pt-4 border-t border-black/5 dark:border-white/5">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-sm bg-black/5 dark:bg-white/5" />
              <div className="w-2.5 h-2.5 rounded-sm bg-indigo-300 dark:bg-indigo-900/60" />
              <div className="w-2.5 h-2.5 rounded-sm bg-indigo-550 dark:bg-indigo-700" />
              <div className="w-2.5 h-2.5 rounded-sm bg-purple-600 dark:bg-purple-500" />
              <span>More</span>
            </div>
          </motion.div>

          {/* Quick Metrics & Top Languages - 4 Cols */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Quick Metrics Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7 }}
              className="p-6 rounded-3xl glass-card grid grid-cols-2 gap-4 border border-black/5 dark:border-white/5"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-black/[0.015] dark:bg-white/[0.015] border border-black/5 dark:border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xs font-extrabold uppercase tracking-wider text-gray-450 dark:text-gray-500 font-space">
                      {stat.label.split(' ')[0]}
                    </span>
                    {stat.icon}
                  </div>
                  <div className="text-lg font-bold font-space text-gray-950 dark:text-white leading-none">
                    {stat.count}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Top Languages */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="p-6 rounded-3xl glass-card flex-1 border border-black/5 dark:border-white/5 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-sm font-bold font-space text-gray-950 dark:text-white mb-5">
                  Top Languages Used
                </h4>
                <div className="space-y-4">
                  {topLanguages.map((lang, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-center text-xs mb-1.5 font-space font-medium text-gray-650 dark:text-gray-300">
                        <span>{lang.name}</span>
                        <span>{lang.percentage}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className={`h-full rounded-full ${lang.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
