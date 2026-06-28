import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaCrown, FaStar, FaAward } from 'react-icons/fa';

export default function Achievements() {
  const achievements = [
    {
      title: 'BCA Graduate (2023-2026)',
      desc: 'Completed technical specialization under MDU with a perfect foundation in computation architectures.',
      icon: <FaCrown className="text-yellow-500" size={22} />,
      badgeText: 'Milestone'
    },
    {
      title: 'Research Paper Author',
      desc: 'Formulated and published "SymptoSense", presenting novel AI symptom detection methodologies.',
      icon: <FaTrophy className="text-orange-500" size={22} />,
      badgeText: 'Publication'
    },
    {
      title: 'Software Engineering Intern',
      desc: 'Engineered production code and scaled assets at product-focused firm InsuranceDekho.',
      icon: <FaMedal className="text-blue-500" size={22} />,
      badgeText: 'Professional'
    },
    {
      title: 'Full Stack Developer Intern',
      desc: 'Developed secure database schema pipelines and robust layouts at Expert Connect.',
      icon: <FaAward className="text-purple-550" size={22} />,
      badgeText: 'Engineering'
    },
    {
      title: 'AI Certifications Expert',
      desc: 'Earned specialized credentials from industry leaders Microsoft Azure, Google AI, and AWS.',
      icon: <FaStar className="text-pink-500" size={22} />,
      badgeText: 'Academic'
    }
  ];

  return (
    <section id="achievements" className="py-20 px-6 relative overflow-hidden">
      {/* Background orb */}
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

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
            Key{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Achievements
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

        {/* Vertical Stack List */}
        <div className="space-y-6">
          {achievements.map((ach, idx) => (
            <motion.div
              initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              key={idx}
              className="p-6 rounded-3xl glass-card flex flex-col sm:flex-row items-center sm:items-start gap-6 border border-black/5 dark:border-white/5 relative overflow-hidden group"
            >
              {/* Spinning star particles inside card */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/[0.02] rounded-full blur-2xl pointer-events-none group-hover:scale-130 transition-transform" />

              {/* Icon Frame */}
              <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 flex items-center justify-center group-hover:rotate-6 transition-transform">
                {ach.icon}
              </div>

              {/* Details */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold font-space text-gray-950 dark:text-white">
                    {ach.title}
                  </h3>
                  <span className="self-center sm:self-auto px-3 py-1 rounded-full text-3xs font-extrabold uppercase tracking-widest font-space bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 text-gray-500 dark:text-gray-400">
                    {ach.badgeText}
                  </span>
                </div>
                <p className="text-gray-650 dark:text-gray-450 leading-relaxed text-sm">
                  {ach.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
