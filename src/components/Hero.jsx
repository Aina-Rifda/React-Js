import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';
import { ArrowRightIcon, SparklesIcon } from './Icons';

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-badge">
            <SparklesIcon className="hero-badge-icon" />
            <span>Inovasi Digital Generasi Baru 2025</span>
          </div>

          <h1 className="hero-title">
            Solusi Rekayasa Digital untuk <span className="gradient-text">Akselerasi Bisnis</span> Anda
          </h1>

          <p className="hero-subtitle">
            TechNova mentransformasi ide bisnis menjadi perangkat lunak modern berkinerja tinggi. Didukung arsitektur cloud handal dan implementasi teknologi mutakhir.
          </p>

          <div className="hero-cta-group">
            <a href="#contact" className="btn-primary">
              Mulai Konsultasi
              <ArrowRightIcon className="btn-icon" />
            </a>
            <a href="#services" className="btn-secondary">
              Eksplorasi Layanan
            </a>
          </div>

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

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="visual-glow"></div>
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
