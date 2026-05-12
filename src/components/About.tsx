const usps = [
  { title: 'PRECISION EQUIPMENT', desc: 'Custom-built racks and competition-spec plates from industry leaders.' },
  { title: 'AC PERFORMANCE FLOOR', desc: 'Fully air-conditioned training floor with premium flooring and ventilation.' },
  { title: 'CERTIFIED TRAINERS', desc: 'All coaches are certified professionals with proven competition-level experience.' },
  { title: 'FREE DIET CONSULT', desc: 'Bespoke nutrition protocols tailored to your body type and performance targets.' },
];

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--surface-low)', position: 'relative', overflow: 'hidden' }}>

      {/* Background decorative glow */}
      <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,224,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div className="container">

        {/* Header */}
        <div style={{ marginBottom: '64px' }}>
          <div className="label-mono" style={{ marginBottom: '16px' }}>// THE FACILITY</div>
          <h2 className="headline-lg" style={{ color: '#ffffff', maxWidth: '700px' }}>
            NOT A GYM. <span style={{ color: 'var(--primary)' }}>A POWERHOUSE.</span>
          </h2>
        </div>

        {/* 2-col layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>

          {/* Left: image + description */}
          <div>
            <div style={{
              position: 'relative', overflow: 'hidden', marginBottom: '32px',
              border: '1px solid var(--outline-variant)',
            }}>
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format"
                alt="Power Fitness Gym Floor"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '360px', objectFit: 'cover', filter: 'grayscale(30%) contrast(1.1) brightness(0.8)', display: 'block' }}
              />
              {/* Primary accent overlay */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', background: 'linear-gradient(to top, rgba(12,14,14,0.95), transparent)' }}>
                <div className="label-mono" style={{ marginBottom: '4px' }}>// SINCE 2018</div>
                <div className="font-heading" style={{ fontSize: '20px', color: '#fff' }}>NOIDA SECTOR 18</div>
              </div>
            </div>

            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--on-surface-variant)', marginBottom: '24px' }}>
              Power Fitness was founded on a simple principle: mediocrity is the enemy. We don't just provide memberships — we provide a high-performance battleground where athletes are forged through data-driven training and elite-level equipment.
            </p>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid var(--outline-variant)', paddingTop: '24px', gap: '8px' }}>
              {[['200+', 'Members'], ['6+', 'Programs'], ['100%', 'Certified']].map(([n, l]) => (
                <div key={l}>
                  <div className="font-heading" style={{ fontSize: '30px', color: 'var(--primary)', lineHeight: 1 }}>{n}</div>
                  <div className="font-mono" style={{ fontSize: '10px', color: 'var(--on-surface-variant)', marginTop: '4px', letterSpacing: '0.08em' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: spec cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--bento-gap)' }}>
            {usps.map(({ title, desc }, i) => (
              <div key={title} className="surface-card" style={{
                padding: '24px', position: 'relative',
              }}>
                <div style={{
                  width: '32px', height: '2px',
                  background: i % 2 === 0 ? 'var(--primary)' : 'var(--secondary)',
                  marginBottom: '16px',
                }}></div>
                <h4 className="font-heading" style={{ fontSize: '16px', color: '#ffffff', marginBottom: '10px' }}>
                  {title}
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* CTA */}
        <div style={{ marginTop: '56px', display: 'flex', gap: '16px' }}>
          <a href="#contact" className="btn-primary">CONTACT US</a>
          <a href="#pricing" className="btn-ghost">VIEW PLANS</a>
        </div>

      </div>
      <div className="neon-line-blue" style={{ marginTop: '80px' }}></div>
    </section>
  );
};

export default About;
