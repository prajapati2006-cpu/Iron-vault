import { useRef, useEffect } from 'react';
import { ArrowRight, Zap } from 'lucide-react';

const Hero = () => {
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Animate counter
    const el = numRef.current;
    if (!el) return;
    let count = 0;
    const interval = setInterval(() => {
      count += 4;
      el.textContent = count + '+';
      if (count >= 200) { el.textContent = '200+'; clearInterval(interval); }
    }, 15);
  }, []);

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', backgroundColor: 'var(--surface)', overflow: 'hidden', paddingTop: '72px' }}>

      {/* Background Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600")',
          backgroundSize: 'cover', backgroundPosition: 'center 30%',
          filter: 'grayscale(60%) contrast(1.1) brightness(0.35)',
          willChange: 'transform', /* promotes to own layer */
        }}></div>
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,14,14,0.95) 0%, rgba(18,20,20,0.6) 60%, rgba(12,14,14,0.9) 100%)' }}></div>
        {/* Bottom fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px', background: 'linear-gradient(to top, var(--surface), transparent)' }}></div>
        {/* Subtle grid — static, no repaints */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(191,255,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(191,255,0,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      </div>

      {/* Neon accent glow top-right */}
      <div style={{ position: 'absolute', top: '20%', right: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(191,255,0,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: '40px', paddingBottom: '120px' }}>

        {/* Label */}
        <div className="badge" style={{ marginBottom: '28px', display: 'inline-flex' }}>
          <Zap size={12} />
          <span>NOIDA SECTOR 18 · EST. 2018</span>
        </div>

        {/* Main heading */}
        <h1 className="display-xl" style={{ color: '#ffffff', marginBottom: '12px', maxWidth: '900px' }}>
          TRAIN HARD.
        </h1>
        <h1 className="display-xl animate-flicker" style={{ color: 'var(--primary)', marginBottom: '32px', maxWidth: '900px' }}>
          LIVE STRONG.
        </h1>

        {/* Sub */}
        <p className="body-text" style={{ fontSize: '18px', maxWidth: '500px', marginBottom: '48px', color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>
          Power Fitness is Noida's premier high-performance training facility. AC gym floor, certified trainers, and a community that drives you beyond your limits.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="#pricing" className="btn-primary">
            START TODAY <ArrowRight size={18} />
          </a>
          <a href="https://wa.me/919876543210" className="btn-ghost">
            WHATSAPP US
          </a>
        </div>

        {/* Stats bar */}
        <div style={{
          marginTop: '80px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          maxWidth: '560px',
        }}>
          {[
            { num: '200+', label: 'Active Members' },
            { num: '6+', label: 'Programs' },
            { num: '2018', label: 'Est. Year' },
          ].map(({ num, label }) => (
            <div key={label} style={{ padding: '20px 0', borderTop: '1px solid rgba(191,255,0,0.2)' }}>
              <div className="font-heading" style={{ fontSize: '28px', color: 'var(--primary)', lineHeight: 1 }}>{num}</div>
              <div className="font-mono" style={{ fontSize: '11px', color: 'var(--on-surface-variant)', marginTop: '4px', letterSpacing: '0.08em' }}>{label}</div>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom neon line */}
      <div className="neon-line" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}></div>
    </section>
  );
};

export default Hero;
