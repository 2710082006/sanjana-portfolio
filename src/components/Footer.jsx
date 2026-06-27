import { Github, Linkedin, Instagram, Terminal, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#050314]/80 py-12 px-6 overflow-hidden">
      {/* Background neon tint */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-neonPurple/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="flex items-center gap-2 font-bold text-lg tracking-wider text-white interactive-hover"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-neonPurple to-neonCyan p-[1.2px] flex items-center justify-center">
              <div className="w-full h-full bg-[#0a081e] rounded-[5px] flex items-center justify-center">
                <Terminal className="w-3.5 h-3.5 text-neonCyan" />
              </div>
            </div>
            <span className="font-extrabold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              SANJANA<span className="text-neonCyan">.PORTFOLIO</span>
            </span>
          </a>
          <p className="text-xs text-gray-500 max-w-xs text-center md:text-left mt-1">
            Engineered for visual storytelling & TechPreneur 2026 evaluation.
          </p>
        </div>

        {/* Links / Stats */}
        <div className="text-xs text-gray-400 flex flex-wrap justify-center gap-6 md:gap-8">
          <a href="#about" className="hover:text-neonCyan transition-colors interactive-hover">About</a>
          <a href="#skills" className="hover:text-neonCyan transition-colors interactive-hover">Skills</a>
          <a href="#projects" className="hover:text-neonCyan transition-colors interactive-hover">Projects</a>
          <a href="#contributions" className="hover:text-neonCyan transition-colors interactive-hover">Contributions</a>
        </div>

        {/* Social Icons & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/2710082006"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-400 hover:text-white hover:border-neonCyan/30 hover:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all duration-300 interactive-hover"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/sanjana-singh-170b62326"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-400 hover:text-white hover:border-neonCyan/30 hover:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all duration-300 interactive-hover"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/@sanjana3577singh"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-400 hover:text-white hover:border-neonCyan/30 hover:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all duration-300 interactive-hover"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
          <div className="text-[10px] text-gray-600 flex items-center gap-1">
            <span>&copy; {currentYear} SANJANA Portfolio. Made with</span>
            <Heart className="w-3 h-3 text-neonPink fill-neonPink animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
}
