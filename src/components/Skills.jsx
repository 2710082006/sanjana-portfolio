import  { useRef } from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Database, Wrench, CheckCircle } from 'lucide-react';
import NeuralBackground from './NeuralBackground';

const SKILLS_DATA = [
  {
    category: 'Frontend',
    icon: <Code className="w-5 h-5 text-neonCyan" />,
    color: 'border-neonCyan/30 hover:border-neonCyan/80',
    glow: 'rgba(0, 242, 254, 0.15)',
    skills: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3 / SASS', level: 90 },
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'React.js', level: 88 },
      { name: 'Tailwind CSS', level: 95 }
    ]
  },
  {
    category: 'Backend',
    icon: <Server className="w-5 h-5 text-neonPurple" />,
    color: 'border-neonPurple/30 hover:border-neonPurple/80',
    glow: 'rgba(127, 0, 255, 0.15)',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 82 },
      { name: 'REST APIs', level: 88 }
    ]
  },
  {
    category: 'Database',
    icon: <Database className="w-5 h-5 text-neonBlue" />,
    color: 'border-neonBlue/30 hover:border-neonBlue/80',
    glow: 'rgba(79, 172, 254, 0.15)',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 84 }
    ]
  },
  {
    category: 'Tools',
    icon: <Wrench className="w-5 h-5 text-neonPink" />,
    color: 'border-neonPink/30 hover:border-neonPink/80',
    glow: 'rgba(255, 0, 127, 0.15)',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 90 },
      { name: 'VS Code', level: 95 }
    ]
  }
];

// Helper Component for 3D tilting card
function TiltCard({ category, icon, skills, color, glow }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Relative mouse position from card center
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Degree limit: rotation range [-10, 10]
    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    cardRef.current.style.boxShadow = `0 20px 45px ${glow}, inset 0 0 15px rgba(255, 255, 255, 0.05)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    cardRef.current.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.4)';
  };

  return (



    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glassmorphism-card rounded-2xl p-6 text-left transition-all duration-300 ease-out border ${color} relative overflow-hidden flex flex-col justify-between`}
      style={{ transformStyle: 'preserve-3d' }}
    >

      
      {/* Background card accent */}
      <div 
        className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-3xl pointer-events-none" 
        style={{ backgroundColor: glow }}
      />
<section className="relative overflow-hidden">

   <NeuralBackground />

   {/* Skills Content */}

</section>
      <div style={{ transform: 'translateZ(30px)' }}>
        {/* Card Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-white/[0.03] rounded-xl border border-white/5 flex-shrink-0">
            {icon}
          </div>
          <h4 className="text-lg font-bold text-white font-sans">{category}</h4>
        </div>

        {/* Skills & Progress list */}
        <div className="space-y-4">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-gray-300 font-sans">{skill.name}</span>
                <span className="font-mono text-gray-500">{skill.level}%</span>
              </div>
              
              {/* Animated Progress Bar */}
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0, delay: index * 0.1, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${glow.split(',')[0] + ',1)'}, #ffffff)`,
                    boxShadow: `0 0 8px ${glow}`
                  }}

                />

                
              </div>
            </div>

            
          ))}
         
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-24 px-6 lg:px-12 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neonPurple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neonCyan/5 rounded-full blur-[120px] pointer-events-none" />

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
            Technical Skills
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto rounded-full" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_DATA.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TiltCard {...card} />
            </motion.div>
          ))}
        </div>

        {/* Sub-quote or micro-animation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="mt-12 text-center text-xs font-mono tracking-widest text-gray-500 uppercase flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4 text-neonCyan" />
          <span>Continually learning and adapting to new technologies</span>
        </motion.div>

      </div>
    </section>
  );
}
