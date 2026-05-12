const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer style={{ backgroundColor: 'var(--surface-dim)', borderTop: '1px solid var(--outline-variant)', paddingTop: '64px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px', paddingBottom: '64px' }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div className="font-heading" style={{ fontSize: '28px', color: '#ffffff', marginBottom: '12px', letterSpacing: '0.04em' }}>
              POWER <span style={{ color: 'var(--primary)' }}>FITNESS</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--on-surface-variant)', lineHeight: 1.7, maxWidth: '240px' }}>
              The premier destination for elite athletes and those who refuse to settle. No shortcuts. Just iron.
            </p>
            <div className="label-mono" style={{ marginTop: '20px', opacity: 0.5 }}>// EST. 2018 · NOIDA</div>
          </div>

          {/* Navigation */}
          <div>
            <div className="label-mono" style={{ marginBottom: '20px' }}>FACILITY</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[['Services', '#services'], ['About', '#about'], ['Pricing', '#pricing'], ['Contact', '#contact']].map(([n, h]) => (
                <li key={n}>
                  <a href={h} style={{ fontSize: '14px', color: 'var(--on-surface-variant)', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
                  >{n}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="label-mono" style={{ marginBottom: '20px' }}>CONNECT</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="tel:9876543210" style={{ fontSize: '14px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-mono)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
              >9876543210</a>
              <a href="mailto:gym@email.com" style={{ fontSize: '14px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-mono)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
              >gym@email.com</a>
              <a href="#" style={{ fontSize: '14px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-mono)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
              >@gymhandle</a>
            </div>
          </div>

          {/* CTA */}
          <div>
            <div className="label-mono" style={{ marginBottom: '20px' }}>READY TO START?</div>
            <a href="https://wa.me/919876543210" className="btn-primary" style={{ display: 'inline-flex', marginBottom: '12px' }}>
              WHATSAPP US
            </a>
            <p style={{ fontSize: '12px', color: 'var(--on-surface-variant)', marginTop: '8px', lineHeight: 1.6 }}>
              Plot 12, Sector 18,<br />Noida, UP 201301
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--outline-variant)', padding: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div className="font-mono" style={{ fontSize: '11px', color: 'var(--on-surface-variant)', opacity: 0.6 }}>
            // © {year} POWER FITNESS. ALL RIGHTS RESERVED.
          </div>
          <div className="font-mono" style={{ fontSize: '11px', color: 'var(--on-surface-variant)', opacity: 0.6 }}>
            BUILT BY <span style={{ color: 'var(--secondary)' }}>VAYRA DIGITAL AGENCY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
