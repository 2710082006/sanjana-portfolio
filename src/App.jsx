import  { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import TeamContribution from './components/TeamContribution';
import ExperienceTimeline from './components/ExperienceTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatbot from "./components/AIChatbot";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Premium Loading Screen */}
      <LoadingScreen onFinished={() => setIsLoading(false)} />

      {/* Main Portfolio Layout */}
      {!isLoading && (
        <div className="relative min-h-screen text-gray-100 selection:bg-neonCyan/30 selection:text-white antialiased">
          
          {/* Hardware Accelerated Particle Background Canvas */}
          <ParticleBackground />

          {/* Fluid Inertial Custom Cursor (Desktop Only) */}
          <CustomCursor />

          {/* Floating Glassmorphic Navigation Header */}
          <Navbar />

          {/* Content sections wrapper */}
          <main className="relative z-10 mx-auto">
            {/* Hero Banner Section */}
            <Hero />

            {/* About Profile & Floating Cubes Section */}
            <About />
 <AIChatbot />
            {/* Futuristic Skills Cards & Progress Section */}
            <Skills />

            {/* Premium Projects Interactive Grid Section */}
            <Projects />

            {/* Team Collaboration Contributions Section */}
            <TeamContribution />

            {/* Glowing Career Milestones Timeline Section */}
            <ExperienceTimeline />
  
            {/* Contact Input Form Section */}
            <Contact />
          </main>

          {/* Sleek Logo & Socials Footer */}
          <Footer />

        </div>
      )}
    </>
  );
}
