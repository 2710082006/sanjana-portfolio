import  { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from "@emailjs/browser";
import { Send, Github, Linkedin, Instagram, MapPin, Mail, Check, Terminal } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleFormSubmit = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) return;

  setIsSubmitting(true);

  try {
    await emailjs.send(
  "service_yvnsmdd",
  "template_zmr8otm",
  {
    name: formData.name,
    email: formData.email,
    message: formData.message,
  },
  "uiYK0poTJPa-JEwP2"
);

    setSubmitStatus("success");
    setFormData({
      name: "",
      email: "",
      message: "",
    });

  } catch (error) {
    console.log(error);
    alert(JSON.stringify(error));
  }

  setIsSubmitting(false);
};
 
  return (
    <section id="contact" className="relative w-full py-24 px-6 lg:px-12 overflow-hidden">
      {/* Background neon blurs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-neonPurple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-neonCyan/5 rounded-full blur-[120px] pointer-events-none" />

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
            Get In Touch
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Tech dashboard contact info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Server/Coordinates Terminal Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glassmorphism-card rounded-2xl p-6 text-left border-white/5 space-y-6 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-neonCyan" />
                    <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase">
                      SYSTEM STATUS: ONLINE
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-neonCyan/30 animate-pulse" />
                    <div className="w-2.5 h-2.5 rounded-full bg-neonPurple/30" />
                  </div>
                </div>

                {/* Info Fields */}
                <div className="space-y-4 font-mono text-xs">
                  <div className="space-y-1">
                    <span className="text-gray-500 uppercase text-[9px] tracking-wider">LATITUDE / LONGITUDE</span>
                    <p className="text-white font-semibold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-neonCyan" /> 12.9716° N, 77.5946° E
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-500 uppercase text-[9px] tracking-wider">CONTACT DIRECTORY</span>
                    <p className="text-white font-semibold flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-neonPurple" /> developer@cse.edu
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-500 uppercase text-[9px] tracking-wider">SECURE SERVER PING</span>
                    <p className="text-neonCyan font-bold">14 ms (SECURE SSL PATH)</p>
                  </div>
                </div>
              </div>

              {/* Text pitch */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  Have an innovative idea for **TechPreneur 2026** or want to discuss a full-stack SaaS build? Send me a encrypted message using the channel. Let's build something next-gen.
                </p>

                {/* Social icons list */}
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/2710082006"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-400 hover:text-white hover:border-neonCyan/40 hover:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all duration-300 interactive-hover"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-400 hover:text-white hover:border-neonCyan/40 hover:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all duration-300 interactive-hover"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-400 hover:text-white hover:border-neonCyan/40 hover:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all duration-300 interactive-hover"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glassmorphism-card rounded-2xl p-6 md:p-8 text-left border-white/5 h-full relative"
            >
              {/* Submission overlays */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#06041a]/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-neonCyan/10 border border-neonCyan/20 flex items-center justify-center text-neonCyan shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                      <Check className="w-8 h-8 animate-bounce" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-white font-sans">Message Dispatched!</h4>
                      <p className="text-xs text-gray-400 font-sans max-w-xs mx-auto">
                        Your message has bypassed normal routes and reached my inbox. I will reply soon.
                      </p>
                    </div>
                    {/* Code simulation output */}
                    <div className="w-full max-w-sm rounded-lg bg-black/40 border border-white/5 p-4 font-mono text-[10px] text-left text-neonCyan">
                      <p>&gt; Connection secure: 200 OK</p>
                      <p>&gt; Data packet payload encrypted: AES-256</p>
                      <p>&gt; SMTP: Mail queued for delivery</p>
                    </div>
                    <button
                      onClick={() => setSubmitStatus(null)}
                      className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-darkBg bg-gradient-to-r from-neonCyan to-neonBlue rounded-xl active:scale-95 transition-all interactive-hover"
                    >
                      Send Another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* The Form */}
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold tracking-wide text-gray-400 font-sans">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.01] text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neonCyan/40 focus:bg-white/[0.03] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold tracking-wide text-gray-400 font-sans">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.01] text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neonPurple/40 focus:bg-white/[0.03] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold tracking-wide text-gray-400 font-sans">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.01] text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neonPink/40 focus:bg-white/[0.03] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-widest text-darkBg bg-gradient-to-r from-neonCyan via-neonBlue to-neonPurple rounded-xl shadow-neon-cyan hover:opacity-95 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:scale-100 interactive-hover"
                >
                  {isSubmitting ? (
                    <>
                      Sending... <div className="w-4 h-4 border-2 border-darkBg border-t-transparent rounded-full animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-3.5 h-3.5 text-darkBg" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
