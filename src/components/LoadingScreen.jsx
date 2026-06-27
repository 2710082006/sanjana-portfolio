import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOG_MESSAGES = [
  "INITIALIZING CSE CORE SYSTEMS...",
  "CONNECTING WEBGL PIPELINE...",
  "CALIBRATING NEON SHADERS...",
  "SPAWNING PARTICLE ENVIRONMENT...",
  "MAPPING DOM INTERFACES...",
  "COMPILING GSAP SCROLL TRIGGERS...",
  "TECHPRENEUR 2026 DEPLOYMENT READY..."
];

export default function LoadingScreen({ onFinished }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Increment log messages periodically
    const logInterval = setInterval(() => {
      setLogIndex((prev) => (prev < LOG_MESSAGES.length - 1 ? prev + 1 : prev));
    }, 600);

    // Dynamic loading speed simulation
    let currentProgress = 0;
    const progressInterval = setInterval(() => {
      const increment = Math.floor(Math.random() * 8) + 2; // Random step
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress === 100) {
        clearInterval(progressInterval);
        clearInterval(logInterval);
        setTimeout(() => {
          setShow(false);
          setTimeout(() => {
            if (onFinished) onFinished();
          }, 800); // Allow fade animation to complete
        }, 600);
      }
    }, 80);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
    };
  }, [onFinished]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02000a] text-white select-none"
        >
          {/* Neon Background Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neonPurple/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neonCyan/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

          {/* Glowing Center Logo */}
          <div className="relative mb-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-neonPurple via-neonBlue to-neonCyan p-[2px] shadow-[0_0_50px_rgba(0,242,254,0.3)]"
            >
              <div className="w-full h-full bg-[#07051a] rounded-[14px] flex items-center justify-center text-3xl font-extrabold text-white tracking-widest">
                CS
              </div>
            </motion.div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-neonPurple to-neonCyan blur-lg opacity-40 animate-pulse" />
          </div>

          {/* Loader Text & Progress */}
          <div className="w-72 md:w-96 text-center space-y-4">
            <div className="flex justify-between items-end">
              {/* Dynamic Engineering Logs */}
              <motion.div 
                key={logIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] md:text-xs font-mono tracking-wider text-neonCyan/80 text-left min-h-[20px]"
              >
                {LOG_MESSAGES[logIndex]}
              </motion.div>
              <span className="text-xl md:text-2xl font-bold font-mono text-neonCyan">{progress}%</span>
            </div>

            {/* Glowing Progress Bar */}
            <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden relative border border-white/5 shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
                className="h-full bg-gradient-to-r from-neonPurple via-neonBlue to-neonCyan shadow-[0_0_10px_#00f2fe]"
              />
            </div>
            
            <p className="text-[10px] md:text-xs font-mono tracking-widest text-gray-500 uppercase">
              Quantum Portfolio Engine v2.0
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
