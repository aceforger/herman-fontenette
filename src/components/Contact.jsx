import { useState, useEffect, useRef } from 'react';
import { siteConfig } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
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
      }
      update() {
        this.y -= this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.008 + time * 0.001) * 0.4;
        this.pulse += 0.03;
        if (this.y < -20) this.reset();
      }
      draw(ctx) {
        const opacity = this.opacity * (0.5 + 0.5 * Math.sin(this.pulse));
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${opacity})`;
        ctx.fill();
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
        this.maxRadius = Math.random() * 60 + 30;
        this.speed = Math.random() * 0.5 + 0.2;
        this.opacity = Math.random() * 0.2 + 0.05;
      }
      update() {
        this.radius += this.speed;
        this.opacity -= 0.002;
        if (this.opacity <= 0) this.reset();
      }
      draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(39, 183, 255, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    for (let i = 0; i < 25; i++) particles.push(new Particle());
    for (let i = 0; i < 5; i++) energyRings.push(new EnergyRing());

    function animate() {
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      energyRings.forEach(r => { r.update(); r.draw(ctx); });
      particles.forEach(p => { p.update(); p.draw(ctx); });
      animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-20 lg:py-24 bg-midnight-navy overflow-hidden">
      
      {/* Canvas Particle System */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ opacity: 0.4 }}></canvas>

      {/* Glow orbs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-electric-blue/3 rounded-full blur-3xl animate-nebulaDrift"></div>
      <div className="absolute bottom-0 right-0 w-56 h-56 bg-dark-purple/5 rounded-full blur-3xl animate-nebulaDrift" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-electric-blue/2 rounded-full blur-3xl animate-pulse"></div>

      {/* Shooting star */}
      <div className="absolute top-10 left-1/4 animate-shootingStar" style={{ animationDelay: '2s', animationDuration: '2s' }}>
        <div className="w-1 h-1 bg-white rounded-full" style={{ boxShadow: '0 0 8px 3px rgba(255,255,255,0.8)' }}></div>
        <div className="w-16 h-0.5 bg-gradient-to-r from-white via-sky-blue/50 to-transparent -rotate-45 -translate-x-16 -translate-y-0.5"></div>
      </div>

      {/* Floating particles */}
      {[...Array(10)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-float"
          style={{
            left: `${15 + Math.random() * 70}%`,
            top: `${15 + Math.random() * 70}%`,
            width: `${2 + Math.random() * 2}px`,
            height: `${2 + Math.random() * 2}px`,
            backgroundColor: Math.random() > 0.5 ? 'rgba(39, 183, 255, 0.25)' : 'rgba(108, 206, 255, 0.15)',
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${4 + Math.random() * 4}s`
          }}
        ></div>
      ))}

      {/* Twinkling stars */}
      {[...Array(6)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-starTwinkle"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            backgroundColor: ['#27B7FF', '#FFFFFF', '#6CCEFF'][Math.floor(Math.random() * 3)],
            animationDelay: `${Math.random() * 3}s`
          }}
        ></div>
      ))}

      {/* Light sweeps */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent animate-shimmer"></div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-dark-purple/15 to-transparent animate-shimmer" style={{ animationDelay: '1.5s' }}></div>

      {/* Rotating ring */}
      <div className="absolute top-10 right-10 w-36 h-36 border border-electric-blue/6 rounded-full animate-slowSpin hidden lg:block"></div>
      
      <div className="relative z-10 max-w-xl mx-auto px-6">
        <div className="text-center mb-8">
          {/* Animated badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-electric-blue/5 border border-electric-blue/10 rounded-full mb-4 animate-scaleInBounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-blue"></span>
            </span>
            <span className="text-electric-blue text-sm uppercase tracking-[0.2em] font-medium">Contact</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-white mt-2 tracking-wider animate-scaleInBounce">Get in Touch</h2>
          <div className="w-12 h-0.5 bg-electric-blue mx-auto mt-3 animate-fadeInUp" style={{ animationDelay: '200ms' }}></div>
        </div>

        {/* Email Display */}
        <div className="text-center mb-6 animate-slideUpFade">
          <a href={`mailto:${siteConfig.contactEmail}`} className="inline-block text-sky-blue hover:text-electric-blue transition-colors font-medium bg-electric-blue/5 px-6 py-2 rounded-full hover:bg-electric-blue/10 transition-all duration-300 border border-electric-blue/10 hover:border-electric-blue/30">
            {siteConfig.contactEmail}
          </a>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="bg-card-bg/90 backdrop-blur-sm border border-card-border rounded-xl p-6 space-y-4 shadow-xl animate-slideUpFade hover:border-electric-blue/20 transition-all duration-500 relative overflow-hidden">
          {/* Inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent rounded-full animate-pulse"></div>
          
          <div className="relative">
            <input 
              type="text" name="name" value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              required placeholder="Name" 
              className="w-full px-4 py-2.5 bg-deep-space/50 border border-card-border rounded-lg text-white text-sm focus:outline-none focus:border-electric-blue/50 focus:ring-2 focus:ring-electric-blue/10 transition-all placeholder-text-muted" 
            />
          </div>
          <div className="relative">
            <input 
              type="email" name="email" value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required placeholder="Email" 
              className="w-full px-4 py-2.5 bg-deep-space/50 border border-card-border rounded-lg text-white text-sm focus:outline-none focus:border-electric-blue/50 focus:ring-2 focus:ring-electric-blue/10 transition-all placeholder-text-muted" 
            />
          </div>
          <div className="relative">
            <textarea 
              name="message" value={formData.message} 
              onChange={(e) => setFormData({...formData, message: e.target.value})} 
              required rows="3" placeholder="Message" 
              className="w-full px-4 py-2.5 bg-deep-space/50 border border-card-border rounded-lg text-white text-sm focus:outline-none focus:border-electric-blue/50 focus:ring-2 focus:ring-electric-blue/10 transition-all resize-none placeholder-text-muted"
            ></textarea>
          </div>
          <button type="submit" className="group w-full py-2.5 bg-electric-blue text-white rounded-full hover:bg-sky-blue transition-all duration-300 font-bold text-sm shadow-lg animate-glowPulse relative overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            {/* Water ripple effect on button */}
            <span className="absolute inset-0 rounded-full">
              <span className="absolute inset-0 rounded-full border border-white/20 animate-ping"></span>
            </span>
            <span className="relative">{submitted ? 'Sent!' : 'Send Message'}</span>
          </button>

          {/* Bottom glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent rounded-full"></div>
        </form>
      </div>
    </section>
  );
}