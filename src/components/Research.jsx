import { motion } from 'framer-motion';
import { FaFileAlt, FaGlobe, FaChevronRight, FaHeartbeat, FaSearch, FaCogs } from 'react-icons/fa';

export default function Research() {
  const objectives = [
    {
      icon: <FaHeartbeat size={16} className="text-indigo-500" />,
      title: 'Symptom Identification',
      desc: 'Formulate heuristic pathways to evaluate user symptom descriptions against large medical databases.'
    },
    {
      icon: <FaSearch size={16} className="text-purple-500" />,
      title: 'Early Stage Screening',
      desc: 'Screen users for critical physiological factors before suggesting formal consultation.'
    },
    {
      icon: <FaCogs size={16} className="text-pink-500" />,
      title: 'Structural Architecture',
      desc: 'Implement highly scalable API middleware to minimize querying latency on relational health systems.'
    }
  ];

  return (
    <section id="research" className="py-20 px-6 relative overflow-hidden bg-black/[0.01] dark:bg-white/[0.01]">
      {/* Background radial highlight */}
      <div className="absolute top-[40%] right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold font-space text-gray-900 dark:text-white"
          >
            Research{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Publication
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

        {/* Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="p-8 sm:p-10 rounded-3xl glass-card relative overflow-hidden group"
        >
          {/* Subtle neon glowing corner border effect */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-indigo-550 to-purple-550 opacity-10 rounded-br-full blur-xl pointer-events-none" />

          {/* Heading Area */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-black/5 dark:border-white/5 pb-8">
            <div>
              <span className="px-3.5 py-1.5 rounded-full text-2xs font-semibold bg-pink-100/50 dark:bg-pink-950/30 text-pink-750 dark:text-pink-400 border border-pink-200/30 dark:border-pink-850/30 uppercase tracking-wider font-space">
                Research Paper Author
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-space text-gray-950 dark:text-white mt-4 leading-tight">
                "SymptoSense: An AI-Powered Non-Medical Symptom Awareness Tool"
              </h3>
            </div>
            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-650 to-purple-650 hover:from-indigo-600 hover:to-purple-600 text-white text-xs font-semibold hover:scale-103 shadow-md shadow-indigo-600/10 active:scale-97 transition-all cursor-pointer group"
              >
                <FaFileAlt size={12} />
                Read Paper
                <FaChevronRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="p-2.5 rounded-full border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-650 dark:text-gray-300 hover:text-indigo-650 dark:hover:text-purple-400 hover:scale-110 active:scale-95 transition-all shadow-sm shadow-black/[0.02] cursor-pointer"
              >
                <FaGlobe size={16} />
              </a>
            </div>
          </div>

          {/* Paper Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Abstract */}
            <div className="lg:col-span-6">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-gray-450 dark:text-gray-400 font-space mb-3.5">
                Abstract
              </h4>
              <p className="text-gray-650 dark:text-gray-450 leading-relaxed text-sm">
                This research paper details the implementation of SymptoSense, a non-medical symptom awareness module leveraging predictive artificial intelligence algorithms. By analyzing textual descriptions of physical distress inputs, the system computes risk categories and maps them to structural symptom families. The module provides a highly responsive, conversational preliminary interface to encourage patient self-awareness before seeking professional assessment.
              </p>
            </div>

            {/* Objectives */}
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-gray-450 dark:text-gray-400 font-space mb-3.5">
                Key Objectives
              </h4>
              {objectives.map((obj, oIdx) => (
                <div key={oIdx} className="flex gap-4 p-3.5 rounded-2xl bg-black/[0.01] dark:bg-white/[0.01] border border-black/5 dark:border-white/5">
                  <div className="p-2 rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 text-gray-700 dark:text-gray-300">
                    {obj.icon}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold font-space text-gray-900 dark:text-white mb-0.5">
                      {obj.title}
                    </h5>
                    <p className="text-2xs text-gray-650 dark:text-gray-450 leading-relaxed">
                      {obj.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
