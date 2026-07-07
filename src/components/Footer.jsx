export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-deep-space py-12 px-6 border-t border-card-border overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-electric-blue/3 rounded-full blur-3xl animate-pulse"></div>
      
      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 bg-electric-blue/15 rounded-full animate-float"
          style={{ left: `${20 + i * 15}%`, top: `${20 + (i % 2) * 40}%`, animationDelay: `${i * 1.5}s` }}></div>
      ))}
      
      <div className="relative max-w-5xl mx-auto text-center">
        <a href="#hero" className="font-display text-xl font-bold text-electric-blue hover:text-sky-blue transition-colors tracking-wider animate-textGlow">
          Herman Fontenette
        </a>
        <div className="flex justify-center gap-8 mt-6">
          {['Home', 'About', 'Books', 'Contact'].map((link) => (
            <a key={link} href={`#${link === 'Home' ? 'hero' : link.toLowerCase()}`} className="text-text-muted hover:text-electric-blue transition-colors text-sm uppercase tracking-wider font-medium">{link}</a>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07" target="_blank" rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-electric-blue via-sky-blue to-electric-blue text-deep-space text-lg font-bold py-4 px-12 rounded-full shadow-xl hover:scale-105 transition-all duration-300 animate-glowPulse overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative">Launch & Go-Live Portal</span>
          </a>
        </div>
        <p className="text-text-muted/30 text-sm mt-8">&copy; {currentYear} Herman Fontenette. All rights reserved.</p>
      </div>
    </footer>
  );
}