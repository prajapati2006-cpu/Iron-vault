import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div style={{ backgroundColor: 'var(--surface)', color: 'var(--on-surface)', fontFamily: 'var(--font-body)' }}>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <About />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
