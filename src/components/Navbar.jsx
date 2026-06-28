import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function Navbar({ isDark, setIsDark }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Research', id: 'research' },
    { name: 'Certificates', id: 'certifications' },
    { name: 'Stats', id: 'github-stats' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section highlighters
      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleLinkClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? 'py-4 glass-nav' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => handleLinkClick('home')}
          className="text-2xl font-bold cursor-pointer font-space bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent hover:scale-105 transition-transform"
        >
          MB.dev
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="flex items-center space-x-1 border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-white dark:text-indigo-900 font-semibold'
                    : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-purple-400'
                }`}
              >
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 rounded-full z-[-1]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.name}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-purple-400 hover:scale-115 active:scale-95 transition-all shadow-sm"
            aria-label="Toggle dark mode"
          >
            {isDark ? <FiSun size={19} /> : <FiMoon size={19} />}
          </button>
        </div>

        {/* Mobile Toggle & Theme Buttons */}
        <div className="flex lg:hidden items-center space-x-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-700 dark:text-gray-200"
            aria-label="Toggle dark mode"
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-700 dark:text-gray-200"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full glass-nav border-t border-black/5 dark:border-white/5 flex flex-col py-6 px-6 space-y-4 lg:hidden z-30"
          >
            {navLinks.map((link, idx) => (
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left py-2.5 px-4 rounded-xl text-base font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-gradient-to-r from-indigo-550 to-purple-550 text-white font-semibold shadow-sm shadow-indigo-500/10'
                    : 'text-gray-650 dark:text-gray-250 hover:bg-black/[0.03] dark:hover:bg-white/[0.03]'
                }`}
              >
                {link.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
