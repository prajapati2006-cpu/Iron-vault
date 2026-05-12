const testimonials = [
  {
    quote: "This isn't a gym where people come to socialize. It's a high-performance lab. The equipment is flawless and the culture drives you harder than you ever thought possible.",
    name: "RAHUL SHARMA",
    role: "Powerlifter · Member since 2020",
  },
  {
    quote: "The trainers here are on a different level. Certified, experienced, and genuinely invested in your progress. Power Fitness has completely transformed my physique.",
    name: "PRIYA MEHTA",
    role: "Competitive Athlete · Member since 2021",
  },
  {
    quote: "Best decision I made was joining Power Fitness. The AC floor, the equipment, the vibe — everything is premium. This is the standard every gym should be held to.",
    name: "ARJUN KAPOOR",
    role: "CrossFit Enthusiast · Member since 2019",
  },
];

const Testimonials = () => {
  return (
    <section style={{ padding: '100px 0', backgroundColor: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>

      {/* Decorative glow */}
      <div style={{ position: 'absolute', top: '50%', right: '-150px', transform: 'translateY(-50%)', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(191,255,0,0.06) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <div className="label-mono" style={{ marginBottom: '16px' }}>// VOICES FROM THE VAULT</div>
          <h2 className="headline-lg" style={{ color: '#ffffff' }}>
            REAL <span style={{ color: 'var(--primary)' }}>RESULTS</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--bento-gap)' }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              background: 'var(--surface-container)', border: '1px solid var(--outline-variant)',
              padding: '32px', position: 'relative',
            }}>
              {/* Quote mark */}
              <div className="font-heading" style={{ fontSize: '80px', color: 'var(--primary)', opacity: 0.15, lineHeight: 0.8, marginBottom: '20px' }}>"</div>

              <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--on-surface-variant)', marginBottom: '28px', fontStyle: 'italic' }}>
                "{t.quote}"
              </p>

              <div style={{ borderTop: '1px solid var(--outline-variant)', paddingTop: '20px' }}>
                <div className="font-heading" style={{ fontSize: '16px', color: '#ffffff' }}>{t.name}</div>
                <div className="font-mono" style={{ fontSize: '11px', color: 'var(--primary)', marginTop: '4px', letterSpacing: '0.05em' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="neon-line-blue" style={{ marginTop: '80px' }}></div>
    </section>
  );
};

export default Testimonials;
