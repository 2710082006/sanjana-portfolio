import { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import video from '../assets/bgvideo .mp4';
import Resume from "../assets/resume.pdf";

// // 3D Laptop Model Component
// function Laptop({ mousePos }) {
//   const groupRef = useRef();
  
//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
    
//     // Rotate base model slightly according to mouse
//     const targetX = mousePos.current.y * 0.15;
//     const targetY = mousePos.current.x * 0.15;
    
//     groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
//     groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;

//     // Soft floating movement
//     groupRef.current.position.y = Math.sin(time * 1.5) * 0.08 - 0.2;
//   });

//   return (
//     <group ref={groupRef} position={[0, -0.2, 0]} scale={1.15}>
//       {/* Laptop Base */}
//       <mesh castShadow receiveShadow>
//         <boxGeometry args={[3.2, 0.12, 2.2]} />
//         <meshPhysicalMaterial 
//           color="#0d0a21" 
//           roughness={0.25} 
//           metalness={0.8}
//           clearcoat={0.5}
//         />
//       </mesh>

//       {/* Keyboard Bed */}
//       <mesh position={[0, 0.065, -0.1]}>
//         <boxGeometry args={[2.8, 0.001, 1.0]} />
//         <meshBasicMaterial color="#070414" />
//       </mesh>

//       {/* Keys - Simulating keys with small grid segments */}
//       <mesh position={[0, 0.07, -0.1]}>
//         <boxGeometry args={[2.7, 0.002, 0.9]} />
//         <meshBasicMaterial color="#1c1935" wireframe />
//       </mesh>

//       {/* Trackpad */}
//       <mesh position={[0, 0.065, 0.7]}>
//         <boxGeometry args={[0.7, 0.001, 0.45]} />
//         <meshBasicMaterial color="#1a153b" />
//       </mesh>

//       {/* Hinge */}
//       <mesh position={[0, 0.06, -1.05]} rotation={[0, 0, Math.PI / 2]}>
//         <cylinderGeometry args={[0.07, 0.07, 3.0, 16]} />
//         <meshBasicMaterial color="#100c28" />
//       </mesh>

//       {/* Screen Lid (angled open at 115 degrees) */}
//       <group position={[0, 0.06, -1.05]} rotation={[Math.PI / 2.6, 0, 0]}>
//         {/* Back Shell */}
//         <mesh position={[0, 1.05, -0.04]}>
//           <boxGeometry args={[3.2, 2.1, 0.08]} />
//           <meshPhysicalMaterial 
//             color="#0d0a21" 
//             roughness={0.25} 
//             metalness={0.8}
//           />
//         </mesh>
        
//         {/* Screen Bezel */}
//         <mesh position={[0, 1.05, 0.002]}>
//           <planeGeometry args={[3.12, 2.02]} />
//           <meshBasicMaterial color="#05030f" />
//         </mesh>

//         {/* Glowing Screen Content */}
//         <mesh position={[0, 1.05, 0.005]}>
//           <planeGeometry args={[2.98, 1.88]} />
//           <meshPhysicalMaterial
//             color="#12003c"
//             emissive="#7f00ff"
//             emissiveIntensity={1.5}
//             roughness={0.15}
//             metalness={0.1}
//           />
//         </mesh>
        
//         {/* Animated Lines/IDE overlay mockup */}
//         <gridHelper args={[2.8, 20, '#00f2fe', '#4facfe']} position={[0, 1.05, 0.006]} rotation={[Math.PI / 2, 0, 0]} opacity={0.6} transparent />
//       </group>
//     </group>
//   );
// }

// Orbiting Neon Geometries
// function FloatingShapes() {
//   const shapesRef = useRef([]);

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
    
//     shapesRef.current.forEach((mesh, index) => {
//       if (mesh) {
//         // Determine orbits dynamically based on index
//         const speed = 0.4 + index * 0.12;
//         const radius = 2.4 + index * 0.45;
//         const angle = time * speed + index * Math.PI * 0.5;
        
//         mesh.position.x = Math.sin(angle) * radius;
//         mesh.position.y = Math.cos(angle * 1.3) * 1.0 + 0.3;
//         mesh.position.z = Math.cos(angle) * 1.0 - 0.5;
        
//         mesh.rotation.x = time * (0.15 + index * 0.08);
//         mesh.rotation.y = time * (0.2 + index * 0.05);
//       }
//     });
//   });

//   return (
//     <>
//       {/* Neon Torus */}
//       <mesh ref={(el) => (shapesRef.current[0] = el)} scale={0.42}>
//         <torusGeometry args={[1.0, 0.28, 16, 64]} />
//         <meshPhysicalMaterial
//           color="#00f2fe"
//           emissive="#00f2fe"
//           emissiveIntensity={0.2}
//           transmission={0.8}
//           roughness={0.1}
//           thickness={0.5}
//         />
//       </mesh>

//       {/* Neon Purple Octahedron */}
//       <mesh ref={(el) => (shapesRef.current[1] = el)} scale={0.48}>
//         <octahedronGeometry />
//         <meshPhysicalMaterial
//           color="#7f00ff"
//           emissive="#7f00ff"
//           emissiveIntensity={0.2}
//           transmission={0.7}
//           roughness={0.15}
//           thickness={0.4}
//         />
//       </mesh>

//       {/* Neon Pink Icosahedron */}
//       <mesh ref={(el) => (shapesRef.current[2] = el)} scale={0.38}>
//         <icosahedronGeometry />
//         <meshPhysicalMaterial
//           color="#ff007f"
//           emissive="#ff007f"
//           emissiveIntensity={0.1}
//           transmission={0.75}
//           roughness={0.2}
//           thickness={0.3}
//         />
//       </mesh>
//     </>
//   );
// }

export default function Hero() {
  const containerRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  // Capture mouse move for lights and 3D camera offsets
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Map to ranges [-1, 1]
      mousePos.current.x = (clientX / innerWidth) * 2 - 1;
      mousePos.current.y = -(clientY / innerHeight) * 2 + 1;

      // Update custom CSS variables for mouse-follow glow effect
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      containerRef.current.style.setProperty('--mouse-x', `${x}px`);
      containerRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20 px-6 lg:px-12"
    >
      {/* Mouse follow radial highlight glow */}
      <div className="absolute inset-0 radial-glow opacity-60 z-0" />

      {/* Grid Pattern layout */}
      <div className="absolute inset-0 bg-grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 relative">
        
        {/* Left Column: Heading, Info, CTAs */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6 md:space-y-8 mt-6 lg:mt-0">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neonCyan/30 bg-neonCyan/5 w-fit"
          >
            <Sparkles className="w-3.5 h-3.5 text-neonCyan animate-pulse" />
           
          </motion.div>

          {/* Typography Header */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none font-sans"
            >
              Hi, I am <br />
              <span className="text-gradient-cyan-purple select-none filter drop-shadow-[0_0_20px_rgba(0,242,254,0.15)]">
                Sanjana
              </span>
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-2xl font-semibold tracking-wide text-gray-300 font-sans"
            >
              
              CSE Student | Web Developer | TechPreneur 2026 Participant
            </motion.h2>
          </div>

          {/* Bio paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base text-gray-400 max-w-xl leading-relaxed font-sans"
          >
            Crafting premium interactive interfaces and highly scalable applications. Merging engineering rigor with design aesthetics to build products that redefine the digital experience.
          </motion.p>

          {/* Button CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            {/* View Projects */}
            <button
              onClick={() => scrollToSection('projects')}
              className="flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-darkBg bg-gradient-to-r from-neonCyan to-neonBlue hover:scale-105 active:scale-95 transition-all duration-300 rounded-xl shadow-neon-cyan interactive-hover group"
            >
              View Projects
              <ArrowRight className="w-4 h-4 text-darkBg group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Download Resume Mock */}
            <a
              href={Resume}
              download="Sanjana_Singh_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors interactive-hover"
            >
              Download Resume
            </a>

            {/* Contact Me */}
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors interactive-hover"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Column: R3F Canvas Model */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="lg:col-span-5 w-full h-[320px] md:h-[450px] lg:h-[550px] relative select-none"
        >
          {/* Neon Ring Background Glow behind canvas */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-80 h-64 md:h-80 bg-neonPurple/15 rounded-full blur-[80px] -z-10 animate-pulse-slow" />
          
          <Canvas
            shadows
            camera={{ position: [0, 0.2, 5.2], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f2fe" />
            <pointLight position={[-5, 5, 5]} intensity={1.0} color="#7f00ff" />
            <spotLight position={[0, 8, 0]} angle={0.3} penumbra={1} intensity={2.0} color="#4facfe" castShadow />
            
            {/* <Laptop mousePos={mousePos} /> */}
            {/* <FloatingShapes /> */}
            
            <Stars radius={100} depth={50} count={100} factor={4} saturation={0.5} fade speed={1.5} />
            
            <OrbitControls 
              enableZoom={false} 
              enablePan={false}
              maxPolarAngle={Math.PI / 1.9}
              minPolarAngle={Math.PI / 2.5}
            />
          </Canvas>
        </motion.div>

      </div>

      <div className="absolute inset-0 bg-black/45 z-[1]" />
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      >
        <source src={video} type="video/mp4" />
      </video>
    </section>
  );
}
