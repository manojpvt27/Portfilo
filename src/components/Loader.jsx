import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ finishLoading }) {
  const [progress, setProgress] = useState(0);
  const [systemMsg, setSystemMsg] = useState('Initializing system modules...');

  const systemMessages = [
    'Initializing portfolio core...',
    'Loading styling frameworks & Tailwind globals...',
    'Compiling interactive canvas particle clusters...',
    'Fetching Manoj\'s professional experience nodes...',
    'Assembling projects, papers, and AI publications...',
    'Synchronizing animations and Framer assets...',
    'System ready. Launching developer space...',
  ];

  useEffect(() => {
    // Increment progress counter
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(finishLoading, 600); // Small exit delay
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, [finishLoading]);

  useEffect(() => {
    // Map progress to system messages
    const messageIndex = Math.min(
      Math.floor((progress / 100) * systemMessages.length),
      systemMessages.length - 1
    );
    setSystemMsg(systemMessages[messageIndex]);
  }, [progress]);

  return (
    <div className="fixed inset-0 z-50 bg-[#030014] flex flex-col justify-center items-center text-white px-6">
      {/* Dynamic light orb glow in background */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-[100px] animate-pulse" />
      <div className="absolute w-[200px] h-[200px] rounded-full bg-purple-500/10 blur-[80px] animate-pulse delay-500" />

      <div className="w-full max-w-md text-center z-10">
        {/* Animated Brand Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold font-space bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-8"
        >
          MB.dev
        </motion.div>

        {/* Counter */}
        <div className="font-space text-6xl font-bold text-gray-100 tracking-tighter mb-4">
          {progress}%
        </div>

        {/* Custom Progress Bar */}
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-6 relative">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status Log */}
        <div className="font-space text-xs text-gray-400 tracking-wide h-6 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={systemMsg}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              &gt; {systemMsg}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
