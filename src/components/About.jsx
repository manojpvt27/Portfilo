import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaBrain, FaLightbulb } from 'react-icons/fa';

export default function About() {
  const cards = [
    {
      icon: <FaCode size={24} className="text-indigo-500" />,
      title: 'Full Stack Development',
      desc: 'Designing and building robust, scalable web architectures from pixel-perfect frontends to performant database schemas.'
    },
    {
      icon: <FaBrain size={24} className="text-purple-500" />,
      title: 'AI & Engineering',
      desc: 'Integrating AI pipelines, orchestrating Prompt Engineering workflows, and building intelligent search and prediction services.'
    },
    {
      icon: <FaLightbulb size={24} className="text-pink-500" />,
      title: 'Problem Solving',
      desc: 'Passionate about structural algorithm design, optimizing execution complexities, and resolving critical engineering bottlenecks.'
    }
  ];

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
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
            About{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Me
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

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left card: Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl glass-card relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:scale-120 transition-transform" />
            
            <div>
              <div className="p-3 bg-indigo-550/10 rounded-2xl w-fit text-indigo-550 dark:text-indigo-400 mb-6">
                <FaGraduationCap size={28} />
              </div>
              <h3 className="text-xl font-bold font-space text-gray-900 dark:text-white mb-2">
                Education & Background
              </h3>
              <p className="text-indigo-650 dark:text-indigo-400 font-semibold mb-4 text-sm font-space">
                Bachelor of Computer Applications (BCA)
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-6">
                Pursuing my degree from <strong>DPG Institute of Technology & Management (MDU)</strong> for the 2023 - 2026 tenure. Cultivating a solid foundation in computer systems engineering, system designs, compilers, databases, and structural analysis.
              </p>
            </div>

            <div className="border-t border-black/5 dark:border-white/5 pt-6 mt-6 flex justify-between items-center text-xs font-semibold tracking-wider uppercase text-gray-450 dark:text-gray-400 font-space">
              <span>Duration</span>
              <span className="text-indigo-650 dark:text-indigo-400">2023 - 2026</span>
            </div>
          </motion.div>

          {/* Right card: Core Areas */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {cards.map((card, idx) => (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                key={idx}
                className="p-6 rounded-3xl glass-card flex flex-col sm:flex-row items-start gap-5 relative overflow-hidden group"
              >
                <div className="p-3.5 bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold font-space text-gray-900 dark:text-white mb-2">
                    {card.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
