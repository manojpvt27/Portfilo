import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

export default function Hero() {
  const words = [
    'Software Engineer',
    'Full Stack Developer',
    'AI & Prompt Engineer',
    'Problem Solver',
  ];
  
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const word = words[currentWordIdx];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(word.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === word) {
          // Pause at end of word
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(word.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden"
    >
      {/* Visual background glows */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Left text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
        >
          <div className="inline-flex items-center self-center lg:self-start px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-100/60 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/30 backdrop-blur-md mb-6 tracking-wide uppercase">
            🚀 Welcome to my developer space
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none text-gray-900 dark:text-white font-space mb-4">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Manoj Bhatt
            </span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-medium text-gray-650 dark:text-gray-300 h-9 mb-6">
            I am a{' '}
            <span className="text-indigo-650 dark:text-indigo-400 font-semibold font-space border-r-2 border-indigo-500 dark:border-indigo-400 pr-1 animate-pulse">
              {currentText}
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl mb-8 leading-relaxed">
            A passionate software engineer specializing in building premium full stack web applications, AI-powered systems, and solving complex computational problems with sleek code.
          </p>

          {/* Social links */}
          <div className="flex justify-center lg:justify-start items-center space-x-4 mb-8">
            {[
              { icon: <FaGithub size={18} />, url: 'https://github.com/manojpvt27' },
              { icon: <FaLinkedinIn size={18} />, url: 'https://www.linkedin.com/in/manoj-bhatt-13851b312/' },
              { icon: <FaEnvelope size={18} />, url: 'mailto:manojpvt27@gmail.com' }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-purple-400 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all shadow-sm shadow-black/[0.02]"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-indigo-650 to-purple-650 hover:from-indigo-600 hover:to-purple-600 text-white font-medium flex items-center justify-center gap-2 hover:scale-103 shadow-md shadow-indigo-650/15 hover:shadow-indigo-600/25 active:scale-97 transition-all cursor-pointer group"
            >
              View Projects
              <FiArrowRight className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-black/10 dark:border-white/10 bg-white/30 dark:bg-white/[0.02] text-gray-800 dark:text-white font-medium backdrop-blur-md hover:bg-white/50 dark:hover:bg-white/[0.05] hover:border-indigo-500/40 hover:scale-103 active:scale-97 transition-all cursor-pointer"
            >
              Contact Me
            </button>
            <a
              href="/Manojbhatt_Cv.pdf"
              download="Manojbhatt_Cv.pdf"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-indigo-500/20 dark:border-purple-550/20 hover:border-indigo-500/40 text-indigo-650 dark:text-purple-400 font-medium hover:scale-103 active:scale-97 transition-all flex items-center justify-center cursor-pointer"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right avatar / interactive canvas area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, cubicBezier: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Avatar Container with Floating Ring */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex justify-center items-center select-none">
            {/* Spinning background gradients */}
            <div className="absolute inset-[-10px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-30 blur-[15px] animate-spin-[12s_linear_infinite]" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-[3px] neon-border">
              {/* Inner Avatar Graphic */}
              <div className="w-full h-full rounded-full bg-[#030014] overflow-hidden flex justify-center items-center relative">
                {/* Visual mesh graphic if no avatar image */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.25)_0%,transparent_70%)]" />
                
                {/* Developer avatar image */}
                <img 
                  src="/Manojimg.jpeg" 
                  alt="Manoj Bhatt" 
                  className="w-full h-full object-cover filter drop-shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Orbiting Floating Icons */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute top-2 left-2 p-3 bg-white/80 dark:bg-black/80 rounded-2xl border border-black/5 dark:border-white/10 shadow-lg text-indigo-500"
            >
              <FaReact size={24} className="animate-spin-[10s_linear_infinite]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-6 right-2 p-3 bg-white/80 dark:bg-black/80 rounded-2xl border border-black/5 dark:border-white/10 shadow-lg text-green-500"
            >
              <FaNodeJs size={24} />
            </motion.div>

            <motion.div
              animate={{ x: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.8 }}
              className="absolute top-24 right-[-10px] p-3 bg-white/80 dark:bg-black/80 rounded-2xl border border-black/5 dark:border-white/10 shadow-lg text-yellow-500"
            >
              <FaPython size={24} />
            </motion.div>

            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut', delay: 1.2 }}
              className="absolute bottom-4 left-4 p-3 bg-white/80 dark:bg-black/80 rounded-2xl border border-black/5 dark:border-white/10 shadow-lg text-orange-550"
            >
              <FaGitAlt size={24} />
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
