/**
 * Komponen Banner Utama (Hero Section)
 * Menampilkan pesan nilai utama (value proposition), metrik pencapaian (social proof),
 * tombol aksi, dan ilustrasi 3D arsitektur dengan animasi mengambang (floating animation).
 */
import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';
import { ArrowRightIcon, SparklesIcon } from './Icons';

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        {/* Kolom Teks & Aksi (Kiri) */}
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge Inovasi */}
          <div className="hero-badge">
            <SparklesIcon className="hero-badge-icon" />
            <span>Inovasi Digital Generasi Baru 2025</span>
          </div>

          {/* Judul Utama */}
          <h1 className="hero-title">
            Solusi Rekayasa Digital untuk <span className="gradient-text">Akselerasi Bisnis</span> Anda
          </h1>

          {/* Subtitle Penjelasan */}
          <p className="hero-subtitle">
            TechNova mentransformasi ide bisnis menjadi perangkat lunak modern berkinerja tinggi. Didukung arsitektur cloud handal dan implementasi teknologi mutakhir.
          </p>

          {/* Tombol CTA Ganda */}
          <div className="hero-cta-group">
            <a href="#contact" className="btn-primary">
              Mulai Konsultasi
              <ArrowRightIcon className="btn-icon" />
            </a>
            <a href="#services" className="btn-secondary">
              Eksplorasi Layanan
            </a>
          </div>

          {/* Metrik Statistik / Bukti Kinerja */}
          <div className="hero-metrics">
            <div className="metric-item">
              <span className="metric-number">50+</span>
              <span className="metric-label">Proyek Sukses</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-number">99.9%</span>
              <span className="metric-label">Sistem Uptime</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-number">4.9/5</span>
              <span className="metric-label">Kepuasan Klien</span>
            </div>
          </div>
        </motion.div>

        {/* Kolom Visual 3D dengan Efek Glow (Kanan) */}
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Efek Cahaya Belakang (Ambient Glow) */}
          <div className="visual-glow"></div>

          {/* Kartu Ilustrasi 3D dengan Animasi Mengambang */}
          <motion.div 
            className="visual-card"
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          >
            <img 
              src={heroImg} 
              alt="TechNova 3D Architecture" 
              className="hero-3d-image"
            />
            {/* Floating Mini Badges */}
            <div className="visual-floating-badge badge-top">
              <div className="status-dot"></div>
              <span>Cloud Ready Architecture</span>
            </div>
            <div className="visual-floating-badge badge-bottom">
              <span className="badge-highlight">🚀 Ultra Fast</span>
              <span>10x Execution Speed</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
