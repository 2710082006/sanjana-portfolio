import { motion } from 'framer-motion';
import {  Code, Cpu, ShieldCheck, Globe } from 'lucide-react';

const TIMELINE_DATA = [
  
 
  {
    phase: 'Frontend Development',
    desc: 'Developed modular React.js modules, glassmorphism cards, and connected global hooks for states.',
    icon: <Code className="w-4 h-4 text-neonPink" />,
    color: '#ff007f'
  },
  {
    phase: 'API Integration',
    desc: 'Wrote robust axios endpoints, synchronized states, structured async queries, and mapped JSON outputs.',
    icon: <Cpu className="w-4 h-4 text-neonBlue" />,
    color: '#4facfe'
  },
  {
    phase: 'Testing',
    desc: 'Conducted end-to-end user path testing, responsive browser checks, verified API fail-safes, and optimized rendering.',
    icon: <ShieldCheck className="w-4 h-4 text-neonCyan" />,
    color: '#00f2fe'
  },
  {
    phase: 'Deployment',
    desc: 'Configured automated CI/CD workflows, optimized build bundles, set up custom domains, and launched on Vercel.',
    icon: <Globe className="w-4 h-4 text-neonPurple" />,
    color: '#7f00ff'
  }
];

const CIRCLE_STATS = [
  { label: 'Frontend', percent: 45, color: '#7f00ff', glow: 'shadow-[0_0_15px_rgba(127,0,255,0.3)]' },
  { label: 'API Connect', percent: 65, color: '#ff007f', glow: 'shadow-[0_0_15px_rgba(255,0,127,0.3)]' },
  { label: 'Deployment', percent: 80, color: '#4facfe', glow: 'shadow-[0_0_15px_rgba(79,172,254,0.3)]' }
];

// Circular Progress Subcomponent
function CircularProgress({ percent, label, color }) {
  const radius = 35;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  
  return (
    <div className="flex flex-col items-center space-y-3 bg-[#0a0822]/40 rounded-2xl p-5 border border-white/5 shadow-inner">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full transform -rotate-90">
          {/* Inner ring */}
          <circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-white/5 fill-transparent"
            strokeWidth={strokeWidth}
          />
          {/* Glowing animated fill */}
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            className="fill-transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: circumference - (percent / 100) * circumference }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono font-bold text-sm text-white">
          {percent}%
        </div>
      </div>
      <span className="text-xs font-semibold text-gray-300 font-sans tracking-wide">{label}</span>
    </div>
  );
}

export default function TeamContribution() {
  return (
    <section id="contributions" className="relative w-full py-24 px-6 lg:px-12 overflow-hidden">
      {/* Glow Rings */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neonCyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neonPurple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
         
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans"
          >
            My Contribution in Team Project
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Timeline */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="relative pl-6 md:pl-8 border-l border-white/5 space-y-8 text-left">
              
              {TIMELINE_DATA.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative space-y-1.5"
                >
                  {/* Timeline point */}
                  <div
                    className="absolute -left-[35px] md:-left-[43px] w-6 h-6 rounded-lg bg-[#0a0820] border flex items-center justify-center shadow-lg"
                    style={{ borderColor: item.color, boxShadow: `0 0 10px ${item.color}50` }}
                  >
                    {item.icon}
                  </div>
                  
                  <h4 className="text-base font-bold text-white font-sans tracking-wide">
                    {item.phase}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>

          {/* Right Column: Circular Indicators & Achievements */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Circular Grid */}
            <div className="grid grid-cols-2 gap-4">
              {CIRCLE_STATS.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <CircularProgress {...stat} />
                </motion.div>
              ))}
            </div>

            {/* Glowing Achievement Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glassmorphism-card rounded-2xl p-6 text-left border-neonCyan/30 bg-gradient-to-br from-[#0c0535] via-[#050314] to-[#040212] relative overflow-hidden group shadow-[0_0_20px_rgba(0,242,254,0.08)]"
            >
              {/* Laser border glow line at the top */}
              

              {/* Decorative radial overlay */}
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-neonCyan/5 rounded-full blur-2xl pointer-events-none" />
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
