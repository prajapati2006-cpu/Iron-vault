import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Services', href: '#services' },
    { name: 'Facility', href: '#about' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>

        {/* Logo */}
        <a href="#" className="font-heading" style={{ fontSize: '22px', color: '#ffffff', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          POWER <span style={{ color: 'var(--primary)' }}>FITNESS</span>
        </a>

        {/* Desktop Links */}
        <div className="desktop-only" style={{ gap: '40px', alignItems: 'center' }}>
          {links.map(link => (
            <a key={link.name} href={link.href} className="font-mono" style={{
              color: 'var(--on-surface-variant)', fontSize: '12px', letterSpacing: '0.1em',
              textTransform: 'uppercase', transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
            >
              {link.name}
            </a>
          ))}
          <a href="#pricing" className="btn-primary" style={{ fontSize: '14px', padding: '12px 28px' }}>
            JOIN NOW
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="mobile-only" onClick={() => setMenuOpen(!menuOpen)} style={{
          background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: '8px',
        }}>
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          background: 'rgba(18,20,20,0.98)', borderTop: '1px solid rgba(191,255,0,0.1)',
          padding: '24px 20px 32px', display: 'flex', flexDirection: 'column', gap: '20px',
          backdropFilter: 'blur(16px)',
        }}>
          {links.map(link => (
            <a key={link.name} href={link.href} className="font-heading" style={{
              color: '#e2e2e2', fontSize: '24px', textTransform: 'uppercase', letterSpacing: '0.05em',
            }}
            onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="#pricing" className="btn-primary" style={{ textAlign: 'center', marginTop: '8px' }}>
            JOIN NOW
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
