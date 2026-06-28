import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

export default function Experience() {
  const experiences = [
    {
      role: 'Software Engineer Intern',
      company: 'InsuranceDekho',
      duration: 'Present',
      description: [
        'Contributing to the core web portal development, optimizing high-traffic page assets and styling modules.',
        'Assisting in the engineering of React modules and REST API layers to support customer insurance policy configurations.',
        'Participating in Agile workflows, Sprint plannings, and writing clean, standardized, modular components.'
      ],
      tags: ['React', 'JavaScript', 'Node.js', 'REST APIs', 'Agile']
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'Expert Connect',
      duration: 'Past Intern',
      description: [
        'Designed and prototyped responsive dashboard systems linking administrative databases to client web panels.',
        'Developed backend services using Express and MongoDB, accelerating general API response rates by optimizing queries.',
        'Integrated multi-role authentication mechanisms and dynamic validation fields on forms.'
      ],
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Formik']
    },
    {
      role: 'Reviewer',
      company: 'Urbanic',
      duration: 'Previous Role',
      description: [
        'Evaluated core application modules, auditing UX flow performance and detailing functional feedback logs.',
        'Collaborated with design and QA teams to report edge-case bugs, styling inconsistencies, and browser compatibility slips.'
      ],
      tags: ['UX Audit', 'Software Testing', 'Quality Assurance', 'Bug Reporting']
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold font-space text-gray-900 dark:text-white"
          >
            Professional{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Experience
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

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-indigo-200 dark:border-purple-950/50 pl-6 sm:pl-10 space-y-12 ml-4 sm:ml-8">
          {experiences.map((exp, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={idx}
              className="relative group"
            >
              {/* Timeline Dot with Icon */}
              <div className="absolute -left-12 sm:-left-16 top-1.5 w-10 h-10 rounded-full bg-white dark:bg-[#0a071c] border-2 border-indigo-550 dark:border-purple-500 flex items-center justify-center text-indigo-550 dark:text-purple-400 group-hover:scale-115 transition-all shadow-md">
                <FaBriefcase size={14} />
              </div>

              {/* Detail Card */}
              <div className="p-6 sm:p-8 rounded-3xl glass-card relative overflow-hidden">
                {/* Duration Badge */}
                <span className="absolute top-6 right-6 px-3 py-1 text-xs font-semibold font-space rounded-full bg-indigo-100/50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200/30 dark:border-indigo-850/30">
                  {exp.duration}
                </span>

                <h3 className="text-xl font-bold font-space text-gray-950 dark:text-white mb-1.5 pr-20">
                  {exp.role}
                </h3>
                <h4 className="text-indigo-650 dark:text-indigo-400 font-semibold font-space text-sm mb-4">
                  {exp.company}
                </h4>

                {/* Bullets */}
                <ul className="space-y-2.5 mb-6 text-gray-650 dark:text-gray-400 text-sm leading-relaxed list-disc pl-4">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5 dark:border-white/5">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-xl text-2xs font-semibold font-space bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 text-gray-600 dark:text-gray-450"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
