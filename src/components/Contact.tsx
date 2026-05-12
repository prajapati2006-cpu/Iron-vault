import { Phone, Mail, MapPin, AtSign, Clock } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  { q: 'CAN I CANCEL ANYTIME?', a: 'Yes. All memberships are month-to-month with no lock-in contracts. Cancel anytime with 7 days notice.' },
  { q: 'ARE PERSONAL TRAINERS CERTIFIED?', a: 'All our coaches hold nationally recognized certifications and minimum 3 years of professional coaching experience.' },
  { q: 'DO YOU OFFER DAY PASSES?', a: 'Yes. Day passes are available at the reception desk. Contact us on WhatsApp to pre-book and avoid disappointment.' },
];

const Contact = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="contact" className="section" style={{ backgroundColor: 'var(--surface-low)' }}>
      <div className="container">

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px' }}>

          {/* LEFT: Contact Info */}
          <div>
            <div className="label-mono" style={{ marginBottom: '16px' }}>// OPERATIONAL HOURS</div>
            <h2 className="headline-lg" style={{ color: '#ffffff', marginBottom: '40px' }}>
              ALWAYS OPEN FOR <span style={{ color: 'var(--primary)' }}>THE DRIVEN</span>
            </h2>

            {/* Hours */}
            <div style={{ marginBottom: '40px', background: 'var(--surface-container)', border: '1px solid var(--outline-variant)', padding: '28px' }}>
              <div className="font-mono" style={{ fontSize: '11px', color: 'var(--primary)', letterSpacing: '0.1em', marginBottom: '20px' }}>
                <Clock size={14} style={{ display: 'inline', marginRight: '8px' }} />
                HOURS
              </div>
              {[
                ['MON – SAT', '06:00 AM – 10:00 PM'],
                ['SUNDAY', '07:00 AM – 02:00 PM'],
              ].map(([day, time]) => (
                <div key={day} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--outline-variant)' }}>
                  <span className="font-mono" style={{ fontSize: '12px', color: 'var(--on-surface-variant)', letterSpacing: '0.08em' }}>{day}</span>
                  <span className="font-heading" style={{ fontSize: '18px', color: '#ffffff' }}>{time}</span>
                </div>
              ))}
              <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-mono)', opacity: 0.6 }}>
                // CLOSED ON NATIONAL HOLIDAYS
              </div>
            </div>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: Phone, label: '9876543210', href: 'tel:9876543210' },
                { icon: Mail, label: 'gym@email.com', href: 'mailto:gym@email.com' },
                { icon: AtSign, label: '@gymhandle', href: '#' },
                { icon: MapPin, label: 'Plot 12, Sector 18, Noida, UP 201301', href: '#location' },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', color: 'var(--on-surface-variant)', transition: 'color 0.2s', fontSize: '14px' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
                >
                  <Icon size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', lineHeight: 1.5 }}>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: FAQ + Map */}
          <div>
            <div className="label-mono" style={{ marginBottom: '16px' }}>// INTELLIGENCE</div>
            <h3 className="headline-md" style={{ color: '#ffffff', marginBottom: '32px' }}>COMMON QUERIES</h3>

            {/* FAQ accordion */}
            <div style={{ marginBottom: '40px' }}>
              {faqs.map((faq, i) => (
                <div key={i} className="accordion-item">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: open === i ? 'var(--primary)' : '#e2e2e2', cursor: 'pointer', padding: '0', textAlign: 'left' }}
                  >
                    <span className="font-mono" style={{ fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      {faq.q}
                    </span>
                    <span className="font-heading" style={{ fontSize: '20px', color: open === i ? 'var(--primary)' : 'var(--outline)', transform: open === i ? 'rotate(45deg)' : 'none', transition: 'all 0.2s', flexShrink: 0, marginLeft: '16px' }}>+</span>
                  </button>
                  {open === i && (
                    <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--on-surface-variant)', lineHeight: 1.7, fontFamily: 'var(--font-body)' }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Map */}
            <div id="location" style={{
              position: 'relative', height: '280px', overflow: 'hidden',
              border: '1px solid var(--outline-variant)',
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.3323537243!2d77.3150532!3d28.5702812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce44e80a793c5%3A0x6b5d911b6bd5d0d!2sSector%2018%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1700000000000"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', filter: 'invert(90%) hue-rotate(180deg) contrast(1.1)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Power Fitness Location"
              ></iframe>
            </div>
            <div style={{ background: 'var(--surface-container)', border: '1px solid var(--outline-variant)', borderTop: 'none', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-mono" style={{ fontSize: '11px', color: 'var(--on-surface-variant)' }}>Plot 12, Sector 18, Noida</span>
              <a href="#pricing" className="btn-primary" style={{ padding: '10px 20px', fontSize: '13px' }}>GET DIRECTIONS</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
