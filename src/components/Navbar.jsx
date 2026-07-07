import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Books', 'Contact'];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-deep-space/95 backdrop-blur-xl shadow-2xl border-b border-card-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo + Author Name */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-electric-blue/20 rounded-full blur-sm group-hover:bg-electric-blue/30 transition-all duration-300"></div>
              <img 
                src="/logos.png" 
                alt="Herman Fontenette Logo" 
                className="relative w-10 h-10 md:w-12 md:h-12 object-contain transition-transform duration-300 group-hover:scale-110"
                style={{ filter: 'drop-shadow(0 0 6px rgba(39,183,255,0.5))' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <span className="font-display text-lg md:text-xl font-bold text-electric-blue hover:text-sky-blue transition-colors whitespace-nowrap tracking-wider">
              Herman Fontenette
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link} href={`#${link === 'Home' ? 'hero' : link.toLowerCase()}`} className="text-text-secondary hover:text-electric-blue transition-colors text-sm uppercase tracking-wider font-medium">
                {link}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-2 bg-deep-space/95 backdrop-blur-xl rounded-xl mt-2 p-4">
            {navLinks.map((link) => (
              <a key={link} href={`#${link === 'Home' ? 'hero' : link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="block px-4 py-3 text-text-secondary hover:text-electric-blue hover:bg-electric-blue/10 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider font-medium">{link}</a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}