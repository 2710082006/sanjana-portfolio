import  { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Code, Box, Rocket, Lightbulb } from 'lucide-react';

const TIMELINE_EVENTS = [
  {
    year: '2024 - 2025',
    title: 'Learning Web Development',
    desc: 'Discovered the passion for engineering digital interfaces. Mastered core HTML, CSS, JavaScript, responsive layouts, and modern coding design systems.',
    icon: <Code className="w-5 h-5 text-neonCyan" />,
    color: '#00f2fe',
    glow: 'rgba(0, 242, 254, 0.15)'
  },
  {
    year: '2025 - 2026',
    title: 'Building Projects',
    desc: 'Constructed detailed full-stack applications. Developed LocalKart and various interactive web games. Integrated database schemas and designed clean REST API pipes.',
    icon: <Box className="w-5 h-5 text-neonPurple" />,
    color: '#7f00ff',
    glow: 'rgba(127, 0, 255, 0.15)'
  },
  {
    year: '2025 - 2026',
    title: 'Participating in TechPreneur 2026',
    desc: 'Entering the startup ecosystem. Participating in the incubator summit to refine pitch strategies, scale architectures, and pitch software solutions to mentors.',
    icon: <Rocket className="w-5 h-5 text-neonPink" />,
    color: '#ff007f',
    glow: 'rgba(255, 0, 127, 0.15)'
  },
  {
    year: '2026 & Beyond',
    title: 'Future Goals',
    desc: 'Aspiring to engineer next-generation web tools. Planning to launch robust SaaS applications, explore machine learning stacks, and dive deeper into WebGL/3D graphics.',
    icon: <Lightbulb className="w-5 h-5 text-neonBlue" />,
    color: '#4facfe',
    glow: 'rgba(79, 172, 254, 0.15)'
  }
];

export default function ExperienceTimeline() {
  const containerRef = useRef(null);

  // Track scroll progress of this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  // Smooth out scroll progression
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section 
      ref={containerRef}
      id="experience" 
      className="relative w-full py-24 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background neon blurs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-neonPurple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neonCyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-20">
          
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans"
          >
            Experience Timeline
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto rounded-full" />
        </div>

        {/* Timeline body */}
        <div className="relative">
          
          {/* Base Background connecting line */}
          <div className="absolute left-[23px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-[1px]" />
          
          {/* Scroll-triggered Neon Connecting Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-[23px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neonCyan via-neonPurple to-neonPink origin-top -translate-x-[1px] shadow-[0_0_15px_#00f2fe]"
          />

          {/* Cards Grid */}
          <div className="space-y-12 relative">
            {TIMELINE_EVENTS.map((event, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx} 
                  className={`flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } relative w-full`}
                >
                  
                  {/* Glowing Node on the line */}
                  <div className="absolute left-[11px] md:left-1/2 top-2 md:top-auto md:-translate-y-1/2 -translate-x-1/2 z-20">
                    <motion.div
                      whileInView={{ scale: [0.8, 1.2, 1], borderColor: event.color }}
                      viewport={{ once: true, margin: '-50px' }}
                      className="w-6 h-6 rounded-lg bg-[#0a0820] border-2 border-white/10 flex items-center justify-center shadow-lg"
                      style={{ boxShadow: `0 0 12px ${event.color}40` }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: event.color }} />
                    </motion.div>
                  </div>

                  {/* Left / Right Card Container */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40, y: 15 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className={`glassmorphism-card rounded-2xl p-6 border-white/5 text-left relative overflow-hidden group hover:border-white/10 ${
                        isEven ? 'md:mr-auto' : 'md:ml-auto'
                      }`}
                      style={{ maxWidth: '480px' }}
                    >
                      {/* Top border light path */}
                      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-neonCyan/30 transition-transform" />

                      <div className="flex gap-4 items-start">
                        {/* Icon */}
                        <div 
                          className="p-2.5 rounded-xl border border-white/5 flex-shrink-0"
                          style={{ backgroundColor: `${event.color}12`, borderColor: `${event.color}33` }}
                        >
                          {event.icon}
                        </div>
                        
                        <div className="space-y-2">
                          <span 
                            className="text-[10px] font-mono font-bold tracking-widest uppercase"
                            style={{ color: event.color }}
                          >
                            {event.year}
                          </span>
                          <h4 className="text-base md:text-lg font-bold text-white font-sans">
                            {event.title}
                          </h4>
                          <p className="text-xs text-gray-400 font-sans leading-relaxed">
                            {event.desc}
                          </p>
                        </div>
                      </div>

                      {/* Small subtle background color radial */}
                      <div 
                        className="absolute -right-8 -bottom-8 w-20 h-20 rounded-full blur-2xl pointer-events-none opacity-40" 
                        style={{ backgroundColor: event.glow }}
                      />
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column on Desktop */}
                  <div className="hidden md:block w-1/2" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
