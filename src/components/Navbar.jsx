/**
 * Komponen Navigasi Utama (Navbar)
 * Berfungsi sebagai sticky/floating header dengan logo brand,
 * tautan navigasi halus (smooth scroll), dan tombol call-to-action (CTA).
 */
export default function Navbar() {
  return (
    <header className="navbar-header">
      <nav className="navbar">
        {/* Identitas Brand / Logo TechNova */}
        <a href="#home" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path 
                d="M13 2L3 14H12L11 22L21 10H12L13 2Z" 
                fill="url(#brand-grad)" 
                stroke="#4f46e5" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="brand-grad" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1"/>
                  <stop offset="1" stopColor="#a855f7"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="brand-name">Tech<span>Nova</span></span>
        </a>

        {/* Menu Navigasi Utama */}
        <ul className="nav-list">
          <li><a href="#home" className="nav-link">Beranda</a></li>
          <li><a href="#services" className="nav-link">Layanan</a></li>
          <li><a href="#why-us" className="nav-link">Keunggulan</a></li>
          <li><a href="#team" className="nav-link">Tim Kami</a></li>
        </ul>

        {/* Tombol Aksi Cepat / CTA */}
        <div className="nav-actions">
          <a href="#contact" className="nav-cta-button">
            Konsultasi Gratis
          </a>
        </div>
      </nav>
    </header>
  );
}
