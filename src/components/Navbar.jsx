import  { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { Bot } from "lucide-react";
import AIChatbot from "./AIChatbot";
const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contributions', href: '#contributions' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link detection on scroll
      const sections = NAV_ITEMS.map(item => item.href.slice(1));
      let currentSection = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-4 md:px-8 py-4 ${
          scrolled ? 'bg-darkBg/65 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2 font-bold text-lg md:text-xl tracking-wider text-white interactive-hover"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neonPurple to-neonCyan p-[1.5px] flex items-center justify-center">
              <div className="w-full h-full bg-[#0a081e] rounded-[6px] flex items-center justify-center">
                <Terminal className="w-4 h-4 text-neonCyan" />
              </div>
            </div>
            <span className="font-extrabold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              SANJANA<span className="text-neonCyan">.PORTFOLIO</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1 glassmorphism rounded-full border-white/5 bg-white/[0.02]">
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-all duration-300 rounded-full interactive-hover ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-neonPurple/20 to-neonCyan/20 rounded-full border border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA / Pitch Link */}
          <div className="hidden lg:flex items-center gap-3">

  {/* Connect Button */}

  <button
    onClick={() => scrollToSection("contact")}
    className="relative px-5 py-2 text-xs font-bold uppercase tracking-widest text-white rounded-full bg-gradient-to-r from-neonPurple to-neonBlue p-[1px] hover:shadow-[0_0_20px_rgba(0,242,254,0.35)] transition-all duration-300"
  >
    <span className="relative flex items-center gap-2 bg-darkBg px-4 py-1.5 rounded-full hover:bg-transparent transition-all">
      Connect
      <ArrowUpRight className="w-4 h-4" />
    </span>
  </button>

  {/* AI Button */}

  <button
    onClick={() => setIsChatOpen(!isChatOpen)}
    className="w-11 h-11 rounded-full
    bg-gradient-to-r
    from-cyan-500
    to-purple-500
    text-white
    flex
    items-center
    justify-center
    shadow-[0_0_20px_rgba(0,255,255,.6)]
    hover:scale-110
    transition-all"
  >
    <Bot size={20} />
  </button>

</div>

          {/* Mobile Menu Toggler */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors interactive-hover"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 lg:hidden bg-darkBg/95 backdrop-blur-lg flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-6 text-left">
              {NAV_ITEMS.map((item, idx) => {
                const id = item.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <motion.a
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(id);
                    }}
                    className={`text-2xl font-bold tracking-widest uppercase flex items-center justify-between ${
                      isActive ? 'text-neonCyan' : 'text-gray-400'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="w-12 h-[1px] bg-white/10" />
                  </motion.a>
                );
              })}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={() => scrollToSection('contact')}
                className="mt-6 w-full py-4 text-center text-sm font-bold uppercase tracking-wider text-white rounded-xl bg-gradient-to-r from-neonPurple to-neonCyan shadow-neon-cyan"
              >
                Hire Me / Connect
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AIChatbot
  isOpen={isChatOpen}
  onClose={() => setIsChatOpen(false)}
/>
    </>
  );
}
