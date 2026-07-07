import { useState, useEffect } from 'react';
import { books } from '../data';

export default function Books() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % books.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextBook = () => setActiveIndex((prev) => (prev + 1) % books.length);
  const prevBook = () => setActiveIndex((prev) => (prev - 1 + books.length) % books.length);

  return (
    <section id="books" className="relative py-24 lg:py-32 overflow-hidden">
      
      {/* Video Background */}
      <div className="absolute inset-0">
        <video 
          src="/Fly.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none'; }}
        ></video>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-deep-space/75"></div>
      </div>

      {/* Star background overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle, rgba(39,183,255,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      {/* Nebula orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl animate-nebulaDrift"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-dark-purple/8 rounded-full blur-3xl animate-nebulaDrift" style={{ animationDelay: '3s' }}></div>

      {/* Floating particles */}
      {[...Array(10)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 bg-electric-blue/25 rounded-full animate-float"
          style={{ left: `${5 + Math.random() * 90}%`, top: `${5 + Math.random() * 90}%`, animationDelay: `${Math.random() * 4}s` }}></div>
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-electric-blue text-sm uppercase tracking-[0.2em] font-medium animate-fadeInUp">Books</span>
          <h2 className="font-display text-4xl md:text-5xl text-white mt-4 tracking-wider animate-scaleInBounce">Published Works</h2>
          <div className="w-16 h-0.5 bg-electric-blue mx-auto mt-4 animate-fadeInUp" style={{ animationDelay: '200ms' }}></div>
        </div>

        {/* Featured Book Carousel */}
        <div 
          className="relative bg-card-bg/90 backdrop-blur-sm border border-card-border rounded-2xl shadow-2xl overflow-hidden max-w-5xl mx-auto animate-slideUpFade hover:border-electric-blue/30 transition-all duration-500"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="grid md:grid-cols-5 min-h-[500px] lg:min-h-[550px]">
            
            {/* Left - Book Cover - FULL SIZE */}
            <div className="md:col-span-2 relative overflow-hidden">
              {/* Progress bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-card-border z-10">
                <div className="h-full bg-electric-blue transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / books.length) * 100}%` }}></div>
              </div>

              {/* Navigation Arrows */}
              <button onClick={prevBook} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card-bg/80 backdrop-blur-sm border border-card-border rounded-full flex items-center justify-center hover:bg-electric-blue hover:text-white transition-all duration-300 z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={nextBook} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card-bg/80 backdrop-blur-sm border border-card-border rounded-full flex items-center justify-center hover:bg-electric-blue hover:text-white transition-all duration-300 z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000 pointer-events-none z-20"></div>

              {books[activeIndex].coverImage ? (
                <img 
                  src={books[activeIndex].coverImage} 
                  alt={books[activeIndex].title} 
                  className="w-full h-full min-h-[500px] lg:min-h-[550px] object-cover transition-all duration-500 hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<div class="w-full h-full min-h-[500px] lg:min-h-[550px] bg-gradient-to-br from-electric-blue/5 to-dark-purple/10 flex items-center justify-center"><div class="text-center p-8"><span class="text-5xl lg:text-6xl font-display font-bold text-electric-blue/15">${books[activeIndex].title.split(' ').slice(0, 2).join(' ')}</span><div class="w-16 h-0.5 bg-electric-blue/20 mx-auto mt-4"></div><span class="text-text-muted text-sm mt-2 block">Cover Coming Soon</span></div></div>`;
                  }}
                />
              ) : (
                <div className="w-full h-full min-h-[500px] lg:min-h-[550px] bg-gradient-to-br from-electric-blue/5 to-dark-purple/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-5xl lg:text-6xl font-display font-bold text-electric-blue/15">{books[activeIndex].title.split(' ').slice(0, 2).join(' ')}</span>
                    <div className="w-16 h-0.5 bg-electric-blue/20 mx-auto mt-4"></div>
                    <span className="text-text-muted text-sm mt-2 block">Cover Coming Soon</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right - Book Details */}
            <div className="md:col-span-3 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-electric-blue text-xs uppercase tracking-wider font-medium">{books[activeIndex].genre}</span>
                <span className="text-text-muted text-sm">|</span>
                <span className="text-text-muted text-xs">Book {activeIndex + 1} of {books.length}</span>
                {!isPaused && <span className="text-text-muted text-xs animate-pulse ml-2">Auto</span>}
              </div>
              
              <h3 className="font-display text-2xl md:text-3xl lg:text-4xl text-white font-bold mb-4 transition-all duration-500 animate-textGlow">{books[activeIndex].title}</h3>
              <p className="text-sky-blue italic text-base mb-4">"{books[activeIndex].quote}"</p>
              <p className="text-text-muted text-sm md:text-base leading-relaxed mb-6 line-clamp-4">{books[activeIndex].description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {books[activeIndex].themes.map((theme, i) => (
                  <span key={i} className="px-3 py-1 bg-electric-blue/5 text-text-muted text-xs rounded-full border border-card-border hover:bg-electric-blue/10 hover:border-electric-blue/30 transition-all duration-300 cursor-default">{theme}</span>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setSelectedBook(books[activeIndex])} className="group px-6 py-3 bg-electric-blue text-white rounded-full hover:bg-sky-blue transition-all duration-300 text-sm font-bold animate-glowPulse relative overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                  <span className="relative">View Full Details</span>
                </button>
                {books[activeIndex].purchaseLinks.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border-2 border-electric-blue/30 text-electric-blue rounded-full hover:bg-electric-blue hover:text-white transition-all duration-300 text-sm font-bold">
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 py-5 border-t border-card-border">
            {books.map((_, i) => (
              <button key={i} onClick={() => setActiveIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-electric-blue w-8' : 'bg-card-border hover:bg-electric-blue/40'}`}></button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-space/80 backdrop-blur-sm animate-fadeIn" onClick={() => setSelectedBook(null)}>
          <div className="bg-card-bg max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl border border-card-border animate-scaleInBounce" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-card-bg p-6 border-b border-card-border flex items-center justify-between rounded-t-2xl">
              <span className="text-electric-blue text-xs uppercase tracking-wider font-medium">{selectedBook.genre}</span>
              <button onClick={() => setSelectedBook(null)} className="text-text-muted hover:text-electric-blue text-2xl leading-none transition-colors">&times;</button>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <h3 className="font-display text-2xl md:text-3xl text-white font-bold">{selectedBook.title}</h3>
              <p className="text-sky-blue italic">"{selectedBook.quote}"</p>
              <p className="text-text-secondary leading-relaxed text-sm">{selectedBook.fullDescription}</p>
              <div className="flex flex-wrap gap-2">
                {selectedBook.themes.map((theme, i) => (
                  <span key={i} className="px-3 py-1 bg-electric-blue/5 text-text-muted text-xs rounded-full border border-card-border">{theme}</span>
                ))}
              </div>
              <div className="pt-4 flex flex-wrap gap-3">
                {selectedBook.purchaseLinks.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="group px-6 py-3 bg-electric-blue text-white rounded-full hover:bg-sky-blue transition-all duration-300 text-sm font-bold relative overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                    <span className="relative">Buy on {link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}