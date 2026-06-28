import { motion } from 'framer-motion';
import { FaCertificate, FaAws, FaMicrosoft, FaGoogle, FaPython, FaUserShield, FaRobot, FaLaptopCode } from 'react-icons/fa';

export default function Certifications() {
  const certifications = [
    {
      title: 'Microsoft Azure AI Essentials',
      issuer: 'Microsoft',
      icon: <FaMicrosoft className="text-blue-500" size={20} />,
      color: 'border-blue-500/25 bg-blue-500/5 text-blue-700 dark:text-blue-400'
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Google',
      icon: <FaGoogle className="text-red-500" size={20} />,
      color: 'border-red-500/25 bg-red-500/5 text-red-700 dark:text-red-400'
    },
    {
      title: 'Machine Learning Using Python',
      issuer: 'University / Tech Partner',
      icon: <FaPython className="text-yellow-500" size={20} />,
      color: 'border-yellow-500/25 bg-yellow-500/5 text-yellow-700 dark:text-yellow-400'
    },
    {
      title: 'AWS Solutions Architecture Job Sim',
      issuer: 'Amazon Web Services',
      icon: <FaAws className="text-orange-500" size={20} />,
      color: 'border-orange-500/25 bg-orange-500/5 text-orange-700 dark:text-orange-400'
    },
    {
      title: 'Accenture Software Eng Job Sim',
      issuer: 'Accenture',
      icon: <FaLaptopCode className="text-purple-550" size={20} />,
      color: 'border-purple-500/25 bg-purple-500/5 text-purple-700 dark:text-purple-400'
    },
    {
      title: 'Career Essentials in Generative AI',
      issuer: 'Microsoft & LinkedIn',
      icon: <FaRobot className="text-pink-500" size={20} />,
      color: 'border-pink-500/25 bg-pink-500/5 text-pink-700 dark:text-pink-400'
    },
    {
      title: 'Career Essentials in Cybersecurity',
      issuer: 'Microsoft & LinkedIn',
      icon: <FaUserShield className="text-emerald-500" size={20} />,
      color: 'border-emerald-500/25 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400'
    }
  ];

  return (
    <section id="certifications" className="py-20 px-6 relative overflow-hidden bg-black/[0.005] dark:bg-white/[0.005]">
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
            Licenses &{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Certifications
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

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              key={idx}
              className="p-6 rounded-3xl glass-card flex items-start gap-5 relative overflow-hidden group border border-black/5 dark:border-white/5"
            >
              {/* Badge Icon Frame */}
              <div className={`p-3 rounded-2xl border ${cert.color} flex items-center justify-center`}>
                {cert.icon}
              </div>

              {/* Text metadata */}
              <div className="flex-1">
                <div className="flex items-center gap-1.5 text-3xs font-extrabold uppercase tracking-widest text-gray-450 dark:text-gray-500 font-space mb-1.5">
                  <FaCertificate size={9} />
                  Credentialed
                </div>
                <h3 className="text-sm font-bold font-space text-gray-950 dark:text-white leading-snug mb-1 group-hover:text-indigo-650 dark:group-hover:text-purple-400 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-gray-650 dark:text-gray-450 text-xs">
                  {cert.issuer}
                </p>
              </div>

              {/* Glowing Corner */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-indigo-500/5 rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
