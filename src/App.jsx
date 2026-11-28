/**
 * Komponen Utama Aplikasi (App)
 * Menyusun tata letak landing page TechNova mulai dari navigasi, 
 * bagian hero, layanan, keunggulan, tim, formulir kontak, hingga footer.
 */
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
      {/* Navigasi Utama */}
      <Navbar />

      {/* Konten Utama Landing Page */}
      <main>
        {/* Banner Utama / Hero Section */}
        <Hero />

        {/* Daftar Layanan Teknologi */}
        <ServicesSection />

        {/* Keunggulan & Mengapa Memilih TechNova */}
        <WhyUsSection />

        {/* Profil Anggota Tim Ahli */}
        <TeamSection />

        {/* Bagian Formulir Konsultasi & Kontak */}
        <section className="section contact-section" id="contact">
          <div className="section-container">
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer / Informasi Penutup & Hak Cipta */}
      <Footer />
    </div>
  );
}

export default App;
