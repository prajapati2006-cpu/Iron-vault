import { Check, X } from 'lucide-react';

const plans = [
  {
    name: 'FOUNDRY',
    price: '₹1,499',
    period: '/month',
    badge: null,
    color: 'secondary',
    features: [
      { text: 'Full Gym Floor Access', included: true },
      { text: 'Locker & Shower Suites', included: true },
      { text: 'Personal Training', included: false },
      { text: 'Recovery Suite Access', included: false },
      { text: 'Diet Consultation', included: false },
    ],
  },
  {
    name: 'ELITE',
    price: '₹2,999',
    period: '/month',
    badge: 'MOST POPULAR',
    color: 'primary',
    features: [
      { text: 'Full Gym Floor Access', included: true },
      { text: 'Locker & Shower Suites', included: true },
      { text: '2x Personal Training /MO', included: true },
      { text: 'Free Diet Consultation', included: true },
      { text: 'Recovery Suite Access', included: false },
    ],
  },
  {
    name: 'VAULT',
    price: '₹4,999',
    period: '/month',
    badge: null,
    color: 'secondary',
    features: [
      { text: 'All Elite Benefits', included: true },
      { text: '4x Personal Training /MO', included: true },
      { text: 'Recovery Suite Access', included: true },
      { text: 'Nutrition Concierge', included: true },
      { text: 'Priority Booking', included: true },
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="section" style={{ backgroundColor: 'var(--surface)' }}>
      <div className="container">

        <div style={{ marginBottom: '64px', textAlign: 'center' }}>
          <div className="label-mono" style={{ marginBottom: '16px', textAlign: 'center', display: 'block' }}>// MEMBERSHIP PLANS</div>
          <h2 className="headline-lg" style={{ color: '#ffffff' }}>
            SECURE YOUR <span style={{ color: 'var(--primary)' }}>SPOT</span>
          </h2>
          <p style={{ maxWidth: '460px', margin: '20px auto 0', color: 'var(--on-surface-variant)', fontSize: '15px', lineHeight: 1.7 }}>
            No contracts. No excuses. Choose the tier that matches your ambition.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--bento-gap)', alignItems: 'stretch' }}>
          {plans.map(plan => (
            <div key={plan.name} className={`pricing-card ${plan.name === 'ELITE' ? 'featured' : ''}`}>
              {plan.badge && (
                <div style={{ position: 'absolute', top: '-1px', left: '32px' }}>
                  <div className="badge-primary badge" style={{ fontSize: '10px' }}>{plan.badge}</div>
                </div>
              )}

              <div style={{ marginBottom: '32px', paddingTop: plan.badge ? '20px' : '0' }}>
                <div className="font-mono" style={{ fontSize: '12px', color: plan.color === 'primary' ? 'var(--primary)' : 'var(--secondary)', marginBottom: '12px', letterSpacing: '0.1em' }}>
                  {plan.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span className="font-heading" style={{ fontSize: '48px', color: plan.name === 'ELITE' ? 'var(--primary)' : '#ffffff', lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span style={{ color: 'var(--on-surface-variant)', fontSize: '14px' }}>{plan.period}</span>
                </div>
              </div>

              <div style={{ flex: 1, marginBottom: '32px' }}>
                {plan.features.map(f => (
                  <div key={f.text} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid var(--outline-variant)', opacity: f.included ? 1 : 0.4 }}>
                    {f.included
                      ? <Check size={16} color="var(--primary)" strokeWidth={2.5} />
                      : <X size={16} color="var(--on-surface-variant)" strokeWidth={2} />
                    }
                    <span style={{ fontSize: '14px', color: f.included ? '#e2e2e2' : 'var(--on-surface-variant)' }}>{f.text}</span>
                  </div>
                ))}
              </div>

              <a href="https://wa.me/919876543210" className={plan.name === 'ELITE' ? 'btn-primary' : 'btn-ghost'} style={{ textAlign: 'center', justifyContent: 'center' }}>
                {plan.name === 'ELITE' ? 'JOIN NOW' : 'GET STARTED'}
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="neon-line" style={{ marginTop: '80px' }}></div>
    </section>
  );
};

export default Pricing;
