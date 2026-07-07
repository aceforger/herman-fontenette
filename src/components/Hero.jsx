import { authorInfo } from '../data';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let energyRings = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Energy particles
    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.6 + 0.3;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.5 ? '39, 183, 255' : '108, 206, 255';
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.04 + 0.02;
      }
      update() {
        this.y -= this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.008) * 0.3;
        this.pulse += this.pulseSpeed;
        if (this.y < -20) this.reset();
      }
      draw(ctx) {
        const opacity = this.opacity * (0.5 + 0.5 * Math.sin(this.pulse));
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${opacity})`;
        ctx.fill();
        // Glow halo
        if (this.size > 1.5) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${this.color}, ${opacity * 0.1})`;
          ctx.fill();
        }
      }
    }

    // Expanding energy rings
    class EnergyRing {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = 0;
        this.maxRadius = Math.random() * 100 + 50;
        this.speed = Math.random() * 0.8 + 0.4;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.color = Math.random() > 0.5 ? '39, 183, 255' : '36, 31, 75';
      }
      update() {
        this.radius += this.speed;
        this.opacity -= 0.003;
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

    for (let i = 0; i < 40; i++) particles.push(new Particle());
    for (let i = 0; i < 8; i++) energyRings.push(new EnergyRing());

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw energy rings
      energyRings.forEach(r => { r.update(); r.draw(ctx); });
      
      // Draw particles
      particles.forEach(p => { p.update(); p.draw(ctx); });
      
      // Connect nearby particles with lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(39, 183, 255, ${0.06 * (1 - dist / 80)})`;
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
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Canvas for particle system */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ opacity: 0.6 }}></canvas>

      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/bg.png" alt="Background" className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none'; }} />
        <div className="absolute inset-0 bg-gradient-to-br from-deep-space/80 via-deep-space/65 to-dark-purple/75"></div>
      </div>

      {/* Stars overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      {/* Nebula drift orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl animate-nebulaDrift"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-dark-purple/8 rounded-full blur-3xl animate-nebulaDrift" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-electric-blue/3 rounded-full blur-3xl animate-pulse"></div>

      {/* Cosmic rings */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 border border-electric-blue/8 rounded-full animate-slowSpin hidden lg:block"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 border border-sky-blue/5 rounded-full animate-slowSpin hidden lg:block" style={{ animationDirection: 'reverse', animationDuration: '25s', margin: '4px' }}></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 border border-dark-purple/10 rounded-full animate-slowSpin hidden lg:block" style={{ animationDuration: '30s', margin: '8px' }}></div>

      {/* Shooting stars */}
      {[...Array(4)].map((_, i) => (
        <div key={i} className="absolute animate-shootingStar"
          style={{
            left: `${25 + i * 20}%`,
            top: `${8 + i * 12}%`,
            animationDelay: `${i * 2.5}s`,
            animationDuration: `${1.5 + i * 0.5}s`
          }}>
          <div className="w-1 h-1 bg-white rounded-full" style={{ boxShadow: '0 0 8px 3px rgba(255,255,255,0.9), 0 0 20px 6px rgba(108,206,255,0.4)' }}></div>
          <div className="w-24 h-0.5 bg-gradient-to-r from-white via-sky-blue/50 to-transparent -rotate-45 -translate-x-24 -translate-y-0.5"></div>
        </div>
      ))}

      {/* Twinkling stars */}
      {[...Array(30)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-starTwinkle"
          style={{
            left: `${3 + Math.random() * 94}%`,
            top: `${3 + Math.random() * 94}%`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            backgroundColor: ['#27B7FF', '#FFFFFF', '#6CCEFF', '#F5C542'][Math.floor(Math.random() * 4)],
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${1.5 + Math.random() * 2.5}s`
          }}
        ></div>
      ))}

      {/* Orbiting planet */}
      <div className="absolute top-1/3 right-1/3 w-48 h-48 hidden lg:block">
        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-sky-blue/50 rounded-full animate-orbitRotate" style={{ boxShadow: '0 0 15px 5px rgba(108,206,255,0.3)' }}></div>
      </div>
      <div className="absolute bottom-1/3 left-1/3 w-36 h-36 hidden lg:block">
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-gold/40 rounded-full animate-orbitRotate" style={{ animationDuration: '10s', animationDirection: 'reverse', boxShadow: '0 0 10px 3px rgba(245,197,66,0.2)' }}></div>
      </div>

      {/* Floating particles (static) */}
      {[...Array(15)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 bg-electric-blue/30 rounded-full animate-float"
          style={{
            left: `${8 + Math.random() * 84}%`,
            top: `${8 + Math.random() * 84}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${5 + Math.random() * 6}s`
          }}
        ></div>
      ))}

      {/* Constellation lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04] hidden lg:block" viewBox="0 0 1200 800" preserveAspectRatio="none">
        {[...Array(5)].map((_, i) => (
          <line key={i}
            x1={100 + i * 200 + Math.random() * 100}
            y1={100 + Math.random() * 600}
            x2={250 + i * 200 + Math.random() * 100}
            y2={100 + Math.random() * 600}
            stroke="#27B7FF"
            strokeWidth="1"
            strokeDasharray="4,8"
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </svg>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-electric-blue to-transparent mx-auto mb-8 animate-scaleInBounce"></div>
        
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-scaleInBounce tracking-wider" style={{ textShadow: '0 0 30px rgba(39,183,255,0.6), 0 0 60px rgba(39,183,255,0.3), 0 0 100px rgba(39,183,255,0.15)' }}>
          {authorInfo.name}
        </h1>
        
        <div className="flex items-center justify-center gap-3 mb-8 animate-slideUpFade" style={{ animationDelay: '200ms' }}>
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-electric-blue"></span>
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-electric-blue"></span>
          </span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-electric-blue"></span>
        </div>
        
        <p className="text-xl md:text-2xl text-sky-blue italic max-w-2xl mx-auto mb-8 animate-slideUpFade" style={{ animationDelay: '300ms' }}>
          "{authorInfo.tagline}"
        </p>
        
        <p className="text-text-secondary max-w-xl mx-auto text-base leading-relaxed mb-10 animate-slideUpFade" style={{ animationDelay: '500ms' }}>
          {authorInfo.shortBio}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scaleInBounce" style={{ animationDelay: '700ms' }}>
          <a href="#books" className="group px-8 py-3.5 bg-electric-blue text-white rounded-full hover:bg-sky-blue transition-all duration-300 font-bold shadow-xl transform hover:-translate-y-1 animate-glowPulse relative overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative flex items-center gap-2">
              Explore Books
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </a>
          <a href="#about" className="px-8 py-3.5 border-2 border-electric-blue/50 text-electric-blue rounded-full hover:bg-electric-blue/10 transition-all duration-300 font-bold transform hover:-translate-y-1 animate-borderGlow">
            About the Author
          </a>
        </div>
        
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/40 to-transparent mx-auto mt-12 animate-fadeInUp" style={{ animationDelay: '900ms' }}></div>
      </div>
    </section>
  );
}