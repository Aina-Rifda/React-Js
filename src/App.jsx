import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WhyUsSection from './components/WhyUsSection';
import TeamSection from './components/TeamSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <WhyUsSection />
        <TeamSection />
        <section className="section contact-section" id="contact">
          <div className="section-container">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
