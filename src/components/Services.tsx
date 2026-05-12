import { useState } from 'react';
import { Dumbbell, HeartPulse, UserCircle, Activity, Car, ShowerHead } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'WEIGHT TRAINING',
    sub: 'Master the fundamentals',
    desc: 'Premium competition-grade equipment with specialized coaching and enough space to go heavy.',
    icon: Dumbbell,
    accent: 'primary',
    bg: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=60&w=600&auto=format&fit=crop',
  },
  {
    id: '02',
    title: 'CARDIO LAB',
    sub: 'High-intensity conditioning',
    desc: 'High-tech treadmills, rowers, and ellipticals — designed to incinerate fat and build endurance.',
    icon: HeartPulse,
    accent: 'secondary',
    bg: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=60&w=600&auto=format&fit=crop',
  },
  {
    id: '03',
    title: '1:1 COACHING',
    sub: 'Bespoke training protocols',
    desc: 'Personalized nutrition and training plans tailored to your specific goals and genetic potential.',
    icon: UserCircle,
    accent: 'primary',
    bg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=60&w=600&auto=format&fit=crop',
  },
  {
    id: '04',
    title: 'YOGA & RECOVERY',
    sub: 'Precision flexibility work',
    desc: 'Structured flexibility and mobility sessions. Recover faster, move better, perform longer.',
    icon: Activity,
    accent: 'secondary',
    bg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=60&w=600&auto=format&fit=crop',
  },
  {
    id: '05',
    title: 'LOCKER SUITES',
    sub: 'Premium facilities',
    desc: 'Secure locker rooms with premium showers. Everything you need before and after your session.',
    icon: ShowerHead,
    accent: 'primary',
    bg: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=60&w=600&auto=format&fit=crop',
  },
  {
    id: '06',
    title: 'FREE PARKING',
    sub: 'Zero friction access',
    desc: 'Dedicated parking for all members — because the only thing that should be a grind is your workout.',
    icon: Car,
    accent: 'secondary',
    bg: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?q=60&w=600&auto=format&fit=crop',
  },
];

const ServiceCard = ({ service }: { service: typeof services[0] }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;
  const isGreen = service.accent === 'primary';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        border: `1px solid ${hovered ? (isGreen ? 'rgba(191,255,0,0.5)' : 'rgba(0,224,255,0.5)') : 'rgba(67,73,51,0.8)'}`,
        transition: 'border-color 0.25s, transform 0.25s',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'default',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '280px',
        willChange: 'transform',
      }}
    >
      {/* Background image layer */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("${service.bg}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: `grayscale(50%) brightness(${hovered ? 0.45 : 0.3}) contrast(1.1)`,
        transition: 'filter 0.35s',
        willChange: 'filter',
        zIndex: 0,
      }}></div>

      {/* Dark gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, rgba(18,20,20,0.4) 0%, rgba(12,14,14,0.92) 70%)`,
        zIndex: 1,
      }}></div>

      {/* Accent top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: isGreen ? 'var(--primary)' : 'var(--secondary)',
        opacity: hovered ? 1 : 0.5,
        transition: 'opacity 0.25s',
        zIndex: 2,
      }}></div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 3, padding: '28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Number */}
        <div className="font-mono" style={{
          fontSize: '11px',
          color: isGreen ? 'var(--primary)' : 'var(--secondary)',
          letterSpacing: '0.1em', marginBottom: '16px', opacity: 0.9,
        }}>
          {service.id} /
        </div>

        {/* Icon */}
        <div style={{ marginBottom: '16px', color: isGreen ? 'var(--primary)' : 'var(--secondary)' }}>
          <Icon size={30} strokeWidth={1.5} />
        </div>

        {/* Text — anchored to bottom */}
        <div style={{ marginTop: 'auto' }}>
          <div className="font-mono" style={{ fontSize: '10px', color: 'rgba(195,202,172,0.7)', letterSpacing: '0.08em', marginBottom: '6px' }}>
            {service.sub}
          </div>
          <h3 className="font-heading" style={{ fontSize: '20px', color: '#ffffff', marginBottom: '10px', lineHeight: 1.1 }}>
            {service.title}
          </h3>
          <p style={{
            fontSize: '13px', lineHeight: 1.6,
            color: 'rgba(226,226,226,0.7)',
            maxHeight: hovered ? '80px' : '0',
            overflow: 'hidden',
            transition: 'max-height 0.3s ease',
          }}>
            {service.desc}
          </p>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  return (
    <section id="services" className="section" style={{ backgroundColor: 'var(--surface)', contain: 'layout style' }}>
      <div className="container">

        {/* Section header */}
        <div style={{ marginBottom: '56px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div className="label-mono" style={{ marginBottom: '14px' }}>// TRAINING PROGRAMS</div>
            <h2 className="headline-lg" style={{ color: '#ffffff' }}>
              SELECT YOUR <span style={{ color: 'var(--primary)' }}>MODULE</span>
            </h2>
          </div>
          <p style={{ maxWidth: '360px', color: 'var(--on-surface-variant)', fontSize: '15px', lineHeight: 1.7 }}>
            Elite specialized training programs designed for those who demand more.
          </p>
        </div>

        {/* Bento grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: 'var(--bento-gap)',
        }}>
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

      </div>
      <div className="neon-line" style={{ marginTop: '80px' }}></div>
    </section>
  );
};

export default Services;
