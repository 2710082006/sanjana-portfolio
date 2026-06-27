// import  { useRef } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { GraduationCap, Target } from 'lucide-react';
import profileImg from '../assets/profesional photo.jpeg';
import sideVideo from '../assets/sidevideo.mp4';

// Subcomponent: Rotating Cube
// function FloatingCube({ position, size, color, speed }) {
//   const meshRef = useRef();

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     // Rotate cube
//     meshRef.current.rotation.x = time * speed * 0.5;
//     meshRef.current.rotation.y = time * speed;
    
//     // Float up and down
//     meshRef.current.position.y = position[1] + Math.sin(time * speed + position[0]) * 0.15;
//   });

//   return (
//     <mesh ref={meshRef} position={position} castShadow>
//       <boxGeometry args={size} />
//       <meshPhysicalMaterial
//         color={color}
//         transmission={0.7}
//         roughness={0.2}
//         metalness={0.1}
//         thickness={0.5}
//         clearcoat={1.0}
//       />
//     </mesh>
//   );
// }

// // Subcomponent: Cube Scene
// function CubesScene() {
//   return (
//     <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
//       <ambientLight intensity={0.5} />
//       <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f2fe" />
//       <pointLight position={[-5, 5, 5]} intensity={1.0} color="#7f00ff" />
      
//       {/* 5 Floating Cubes with different speeds and colors */}
//       <FloatingCube position={[-1.2, 0.8, 0]} size={[0.5, 0.5, 0.5]} color="#7f00ff" speed={0.6} />
//       <FloatingCube position={[1.4, 0.5, -0.5]} size={[0.6, 0.6, 0.6]} color="#00f2fe" speed={0.8} />
//       <FloatingCube position={[-0.8, -0.9, 0.5]} size={[0.4, 0.4, 0.4]} color="#ff007f" speed={1.1} />
//       <FloatingCube position={[0.9, -0.7, -0.2]} size={[0.5, 0.5, 0.5]} color="#4facfe" speed={0.7} />
//       <FloatingCube position={[0.1, 0.1, 0.2]} size={[0.7, 0.7, 0.7]} color="#ffffff" speed={0.5} />
//     </Canvas>
//   );
// }

export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-neonCyan" />,
      title: "Education",
      subtitle: "B.Tech in Computer Science & Engineering",
      desc: "Expected Graduation: 2026. Specialized in Full-Stack Web Development, Data Structures, and Software Engineering principles."
    },
    {
      icon: <Target className="w-5 h-5 text-neonPurple" />,
      title: "Career Goals",
      subtitle: "Full-Stack Development & Techpreneurship",
      desc: "Aspiring to design state-of-the-art SaaS architectures and scale web tech startups. Seeking to leverage TechPreneur 2026 training into a launchpad."
    }
  ];

  return (
    <section id="about" className="relative w-full py-24 px-6 lg:px-12 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-neonCyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-neonPurple/5 rounded-full blur-[100px] pointer-events-none" />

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
            About Me
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left / Center Content Column */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Main Bio Glassmorphic Card */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="glassmorphism-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center"
            >
              
              {/* Premium Portrait */}
              <div className="relative w-36 h-36 md:w-44 md:h-44 flex-shrink-0 rounded-2xl bg-gradient-to-tr from-neonPurple to-neonCyan p-[2px] shadow-[0_0_30px_rgba(127,0,255,0.2)] overflow-hidden group">
                <div className="w-full h-full bg-[#0a081e] rounded-[14px] overflow-hidden relative">
                  <img
                    src={profileImg}
                    alt="CSE Student Avatar"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out select-none"
                  />
                  {/* Subtle neon overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neonPurple/20 to-transparent opacity-60 pointer-events-none" />
                </div>
              </div>

              {/* Bio Details */}
              <div className="flex-1 text-left space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-neonCyan uppercase font-semibold">
                    Computer Science Student
                  </span>
                 
                </div>
                
                <p className="text-sm text-gray-400 leading-relaxed font-sans">
                   Hi, I'm Sanjana Singh, a second-year Computer Science and Engineering student passionate about web development and problem-solving.
              I enjoy building modern, responsive, and user-friendly web applications using technologies such as HTML, CSS, JavaScript, React, Node.js, and MySQL.
              I am constantly improving my development skills by creating real-world projects and exploring new technologies.
              Along with web development. I have a strong interest in data structures and algorithms, which helps me write efficient code and solve complex problems.
                </p>
              </div>
            </motion.div>

            {/* Info Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="glassmorphism-card rounded-2xl p-6 text-left flex gap-4 items-start"
                >
                  <div className="p-3 bg-white/[0.03] rounded-xl border border-white/5 flex-shrink-0">
                    {card.icon}
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white/50">{card.title}</h5>
                    <h6 className="text-base font-bold text-white font-sans">{card.subtitle}</h6>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans pt-1">{card.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Column: Side Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 w-full min-h-[300px] lg:min-h-full rounded-2xl glassmorphism-card border-white/5 overflow-hidden relative select-none"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={sideVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
