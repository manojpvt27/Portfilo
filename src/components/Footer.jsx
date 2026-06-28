import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronUp, FaGithub, FaLinkedinIn, FaHeart } from 'react-icons/fa';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  // SVG parameters for radial progress
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <footer className="py-12 border-t border-black/5 dark:border-white/5 bg-transparent text-center relative px-6 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo Copyright */}
        <div className="text-sm font-space text-gray-500 dark:text-gray-450">
          © {currentYear} <span className="font-bold text-gray-900 dark:text-white">Manoj Bhatt</span>. All rights reserved.
        </div>

        {/* Developer Credit */}
        <div className="flex items-center gap-1.5 text-xs text-gray-450 dark:text-gray-500 font-space font-medium">
          Built with <FaHeart size={11} className="text-red-500 animate-pulse" /> using React, Tailwind & Framer Motion
        </div>

        {/* Social Quick-actions */}
        <div className="flex items-center space-x-3">
          {[
            { icon: <FaGithub size={15} />, url: 'https://github.com/manojpvt27' },
            { icon: <FaLinkedinIn size={15} />, url: 'https://www.linkedin.com/in/manoj-bhatt-13851b312/' }
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-650 dark:text-gray-400 hover:text-indigo-650 dark:hover:text-purple-400 hover:scale-105 active:scale-95 transition-all shadow-sm"
            >
              {social.icon}
            </a>
          ))}
        </div>

      </div>

      {/* Floating Back to Top with circular progress */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white dark:bg-[#0a071c] border border-black/5 dark:border-white/5 shadow-lg flex items-center justify-center text-indigo-550 dark:text-purple-400 hover:scale-110 active:scale-90 transition-transform cursor-pointer"
            aria-label="Scroll back to top"
          >
            {/* Scroll progress ring */}
            <svg className="absolute w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 44 44">
              <circle
                className="text-black/5 dark:text-white/5"
                strokeWidth="2.5"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="22"
                cy="22"
              />
              <circle
                className="text-indigo-550 dark:text-purple-400 transition-all duration-75"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="22"
                cy="22"
              />
            </svg>
            <FaChevronUp size={12} className="relative z-10" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
