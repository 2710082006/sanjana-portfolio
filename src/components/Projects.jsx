import  { useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2 } from 'lucide-react';

import FruitVerseImg from '../assets/FruitVerse.png';
import snakegameImg from '../assets/Pixel Snake.jpg';

const PROJECTS_DATA = [
  
  {
    title: 'AI Fruit Product Website',
    category: 'Bio-Tech landing page',
    desc: 'An automated computer vision platform evaluating fruit freshness and quality indices. Showcases smart gauge components, micro-sensor telemetry, and AI modeling.',
    tech: ['React.js', 'Tailwind CSS', 'Three.js', 'GSAP', 'TensorFlow.js'],
    image: FruitVerseImg,
    demoLink: 'https://visionary-taffy-3c788b.netlify.app/',
    gitLink: 'https://github.com/2710082006/fruitverse.git',
    glow: 'rgba(127, 0, 255, 0.15)',
    border: 'hover:border-neonPurple/50'
  },
  {
    title: 'Snake Game',
    category: 'Game',
    desc: 'A high-fidelity retro 3D arcade experience built directly in React. Implements grid coordinates, collision detection, high score tracking, and immersive neon visual effects.',
    tech: ['HTML5 ','CSS','JavaScript'],
    image: snakegameImg,
    demoLink: 'https://demo.example.com',
    glow: 'rgba(255, 0, 127, 0.15)',
    border: 'hover:border-neonPink/50'
  },
  
];

// Subcomponent: 3D Project Card
function ProjectCard({ title, category, desc, tech, image, demoLink, gitLink, glow, border }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Degree limit: rotation range [-8, 8]
    const rotateX = ((centerY - y) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * 8;

    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    cardRef.current.style.boxShadow = `0 25px 50px ${glow}, inset 0 0 20px rgba(255, 255, 255, 0.03)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    cardRef.current.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.37)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glassmorphism-card rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 ease-out text-left flex flex-col justify-between h-full ${border}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Project Image Wrapper */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black/40 border-b border-white/5 group">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 select-none"
        />
        
        {/* Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050314] via-transparent to-transparent opacity-90" />
        
        {/* Category Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full border border-white/10 bg-black/70 backdrop-blur-md text-[9px] font-mono tracking-widest text-gray-300 uppercase">
          {category}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-6" style={{ transform: 'translateZ(25px)' }}>
        <div className="space-y-3">
          <h4 className="text-xl md:text-2xl font-bold text-white font-sans tracking-tight">{title}</h4>
          <p className="text-xs text-gray-400 leading-relaxed font-sans min-h-[60px]">{desc}</p>
        </div>

        {/* Tech Badges */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-md border border-white/5 bg-white/[0.02] text-[9px] font-mono text-gray-400 hover:text-white hover:border-white/10 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="w-full h-[1px] bg-white/5" />

          {/* Action Links */}
          <div className="flex items-center justify-between">
            <a
              href={gitLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-neonCyan transition-colors interactive-hover font-mono"
            >
              <Github className="w-4 h-4" /> Code Source
            </a>
            <a
              href={demoLink}
              target={demoLink.startsWith('#') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-4 py-2 text-xs font-bold uppercase tracking-wider text-darkBg bg-gradient-to-r from-neonCyan to-neonBlue rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all interactive-hover"
            >
              Live Demo <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative w-full py-24 px-6 lg:px-12 overflow-hidden">
      {/* Background Neon Blurs */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-neonPurple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-neonCyan/5 rounded-full blur-[100px] pointer-events-none" />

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
            Featured Projects
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-xs font-mono text-gray-500 flex items-center justify-center gap-1.5">
            <Code2 className="w-4 h-4 text-neonCyan" /> View all repositories and projects on my 
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-neonCyan hover:underline font-bold interactive-hover">GitHub Profile</a>.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
