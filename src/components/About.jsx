import { authorInfo } from '../data';
import { useEffect, useRef } from 'react';

export default function About() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let energyRings = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.4 + 0.2;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.5 ? '39, 183, 255' : '108, 206, 255';
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.04 + 0.02;
      }
      update() {
        this.y -= this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.008 + time * 0.001) * 0.4;
        this.pulse += this.pulseSpeed;
        if (this.y < -20) this.reset();
      }
      draw(ctx) {
        const opacity = this.opacity * (0.5 + 0.5 * Math.sin(this.pulse));
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${opacity})`;
        ctx.fill();
        if (this.size > 1.5) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${this.color}, ${opacity * 0.08})`;
          ctx.fill();
        }
      }
    }

    class EnergyRing {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = 0;
        this.maxRadius = Math.random() * 80 + 40;
        this.speed = Math.random() * 0.6 + 0.3;
        this.opacity = Math.random() * 0.25 + 0.08;
        this.color = Math.random() > 0.5 ? '39, 183, 255' : '36, 31, 75';
      }
      update() {
        this.radius += this.speed;
        this.opacity -= 0.002;
        if (this.opacity <= 0) this.reset();
      }
      draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    for (let i = 0; i < 30; i++) particles.push(new Particle());
    for (let i = 0; i < 6; i++) energyRings.push(new EnergyRing());

    function animate() {
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      energyRings.forEach(r => { r.update(); r.draw(ctx); });
      particles.forEach(p => { p.update(); p.draw(ctx); });
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 70) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(39, 183, 255, ${0.05 * (1 - dist / 70)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-midnight-navy overflow-hidden">
      
      {/* Canvas Particle System */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ opacity: 0.5 }}></canvas>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric-blue/3 rounded-full blur-3xl animate-nebulaDrift"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-dark-purple/5 rounded-full blur-3xl animate-nebulaDrift" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/2 rounded-full blur-3xl animate-pulse"></div>

      {/* Shooting stars */}
      <div className="absolute top-10 right-1/4 animate-shootingStar" style={{ animationDelay: '1s', animationDuration: '2.5s' }}>
        <div className="w-1 h-1 bg-white rounded-full" style={{ boxShadow: '0 0 8px 3px rgba(255,255,255,0.8), 0 0 20px 6px rgba(108,206,255,0.3)' }}></div>
        <div className="w-20 h-0.5 bg-gradient-to-r from-white via-sky-blue/50 to-transparent -rotate-45 -translate-x-20 -translate-y-0.5"></div>
      </div>
      <div className="absolute top-1/3 left-1/4 animate-shootingStar" style={{ animationDelay: '4s', animationDuration: '3s' }}>
        <div className="w-1 h-1 bg-sky-blue rounded-full" style={{ boxShadow: '0 0 6px 2px rgba(108,206,255,0.7)' }}></div>
        <div className="w-16 h-0.5 bg-gradient-to-r from-sky-blue via-white/50 to-transparent -rotate-35 -translate-x-16 -translate-y-0.5"></div>
      </div>

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-float"
          style={{
            left: `${8 + Math.random() * 84}%`,
            top: `${8 + Math.random() * 84}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            backgroundColor: Math.random() > 0.5 ? 'rgba(39, 183, 255, 0.3)' : 'rgba(108, 206, 255, 0.2)',
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${5 + Math.random() * 5}s`
          }}
        ></div>
      ))}

      {/* Cosmic rings */}
      <div className="absolute top-1/4 right-1/4 w-60 h-60 border border-electric-blue/6 rounded-full animate-slowSpin hidden lg:block"></div>
      <div className="absolute top-1/4 right-1/4 w-52 h-52 border border-sky-blue/4 rounded-full animate-slowSpin hidden lg:block" style={{ animationDirection: 'reverse', animationDuration: '25s', margin: '4px' }}></div>

      {/* Light sweeps */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent animate-shimmer"></div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-dark-purple/20 to-transparent animate-shimmer" style={{ animationDelay: '1.5s' }}></div>

      {/* Twinkling stars */}
      {[...Array(10)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-starTwinkle"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            backgroundColor: ['#27B7FF', '#FFFFFF', '#6CCEFF', '#F5C542'][Math.floor(Math.random() * 4)],
            animationDelay: `${Math.random() * 3}s`
          }}
        ></div>
      ))}

      {/* Energy wave lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] hidden lg:block" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <path d="M0,200 Q300,100 600,200 Q900,300 1200,200" stroke="#27B7FF" strokeWidth="1" fill="none" className="animate-pulse" />
        <path d="M0,400 Q300,300 600,400 Q900,500 1200,400" stroke="#6CCEFF" strokeWidth="1" fill="none" className="animate-pulse" style={{ animationDelay: '1s' }} />
        <path d="M0,600 Q300,500 600,600 Q900,700 1200,600" stroke="#241F4B" strokeWidth="1" fill="none" className="animate-pulse" style={{ animationDelay: '2s' }} />
      </svg>

      {/* Orbiting dots */}
      <div className="absolute top-1/3 right-1/3 w-36 h-36 hidden lg:block">
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-electric-blue/30 rounded-full animate-orbitRotate shadow-lg shadow-electric-blue/20"></div>
      </div>
      <div className="absolute bottom-1/3 left-1/3 w-28 h-28 hidden lg:block">
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-sky-blue/40 rounded-full animate-orbitRotate shadow-lg shadow-sky-blue/20" style={{ animationDuration: '6s', animationDirection: 'reverse' }}></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          {/* Animated badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-electric-blue/5 border border-electric-blue/10 rounded-full mb-4 animate-scaleInBounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-blue"></span>
            </span>
            <span className="text-electric-blue text-sm uppercase tracking-[0.2em] font-medium">About</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-white mt-4 tracking-wider animate-scaleInBounce">The Author</h2>
          <div className="w-16 h-0.5 bg-electric-blue mx-auto mt-4 animate-fadeInUp" style={{ animationDelay: '200ms' }}></div>
        </div>

        {/* Author Photo + Description */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Left - Author Photo with glow effects */}
          <div className="flex items-stretch animate-slideUpFade">
            <div className="relative group w-full">
              <div className="absolute -inset-3 bg-gradient-to-br from-electric-blue/15 to-dark-purple/8 rounded-xl blur-lg group-hover:from-electric-blue/25 group-hover:to-dark-purple/15 transition-all duration-500 animate-pulse"></div>
              <div className="absolute -inset-1 border-2 border-electric-blue/10 rounded-xl blur-[2px] group-hover:border-electric-blue/30 transition-all duration-500 animate-borderGlow"></div>
              <div className="relative w-full h-full min-h-[280px] rounded-xl overflow-hidden border border-card-border group-hover:border-electric-blue/30 transition-all duration-500 shadow-xl">
                <img 
                  src="/author.png" 
                  alt={authorInfo.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="w-full h-full bg-gradient-to-br from-electric-blue/5 to-dark-purple/10 flex items-center justify-center">
                        <div class="text-center p-6">
                          <span class="text-4xl font-display font-bold text-electric-blue/20">HF</span>
                        </div>
                      </div>
                    `;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                        animationDelay: `${Math.random() * 1.5}s`,
                        animationDuration: `${1 + Math.random() * 2}s`
                      }}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Description with animations */}
          <div className="bg-card-bg border border-card-border rounded-xl p-5 lg:p-6 shadow-xl animate-slideUpFade hover:border-electric-blue/30 transition-all duration-500 flex flex-col justify-center min-h-[280px] relative overflow-hidden" style={{ animationDelay: '200ms' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/40 to-transparent rounded-full animate-pulse"></div>
            
            <h3 className="font-display text-lg md:text-xl text-electric-blue font-bold mb-3 tracking-wider animate-textGlow">{authorInfo.name}</h3>
            <div className="space-y-2 flex-1 overflow-y-auto text-xs md:text-sm">
              {authorInfo.fullBio.split('\n\n').slice(0, 2).map((paragraph, index) => (
                <p key={index} className="text-text-secondary leading-relaxed hover:text-white/90 transition-colors duration-300">{paragraph}</p>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-1.5 mt-3 pt-3 border-t border-card-border">
              {authorInfo.highlights.slice(0, 4).map((item, index) => (
                <div key={index} 
                  className="flex items-center gap-1.5 p-1.5 bg-electric-blue/5 border border-card-border rounded-lg hover:bg-electric-blue/10 hover:border-electric-blue/30 transition-all duration-300 cursor-default group animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}>
                  <span className="w-1 h-1 bg-electric-blue rounded-full flex-shrink-0 group-hover:animate-pulse"></span>
                  <span className="text-text-muted text-[10px] font-medium group-hover:text-white/80 transition-colors">{item}</span>
                </div>
              ))}
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent rounded-full mt-3 group-hover:w-32 transition-all duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
}