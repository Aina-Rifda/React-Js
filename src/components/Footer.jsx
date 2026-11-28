/**
 * Komponen Penutup / Footer (Footer)
 * Menampilkan ringkasan profil TechNova, tautan navigasi cepat, 
 * daftar layanan, info legal, serta hak cipta dinamis.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="modern-footer">
      <div className="footer-container">
        {/* Grid 4 Kolom Informasi Footer */}
        <div className="footer-top-grid">
          {/* Kolom 1: Brand & Ringkasan */}
          <div className="footer-brand-col">
            <div className="footer-brand">
              <div className="brand-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="#818cf8"/>
                </svg>
              </div>
              <span className="brand-name white">Tech<span>Nova</span></span>
            </div>
            <p className="footer-desc">
              Mitra rekayasa digital terpercaya untuk perusahaan rintisan dan korporasi. Kami membangun perangkat lunak modern dengan standar performa dan keandalan kelas dunia.
            </p>
          </div>

          {/* Kolom 2: Navigasi Internal */}
          <div className="footer-links-col">
            <h4 className="footer-title">Navigasi</h4>
            <ul className="footer-list">
              <li><a href="#home">Beranda</a></li>
              <li><a href="#services">Layanan</a></li>
              <li><a href="#why-us">Keunggulan</a></li>
              <li><a href="#team">Tim Kami</a></li>
              <li><a href="#contact">Kontak</a></li>
            </ul>
          </div>

          {/* Kolom 3: Layanan Unggulan */}
          <div className="footer-links-col">
            <h4 className="footer-title">Layanan Unggulan</h4>
            <ul className="footer-list">
              <li><a href="#services">Cloud Architecture</a></li>
              <li><a href="#services">Web & Mobile Apps</a></li>
              <li><a href="#services">AI Automation</a></li>
              <li><a href="#services">UI/UX Design System</a></li>
              <li><a href="#services">Cybersecurity Audit</a></li>
            </ul>
          </div>

          {/* Kolom 4: Alamat & Kontak */}
          <div className="footer-links-col">
            <h4 className="footer-title">Lokasi & Kontak</h4>
            <p className="footer-contact-text">
              Cyber 2 Tower, Kuningan Barat,<br/>
              Jakarta Selatan, Indonesia
            </p>
            <p className="footer-contact-text">
              <strong>Email:</strong> halo@technova.id<br/>
              <strong>Telepon:</strong> +62 21 5088 7200
            </p>
          </div>
        </div>

        {/* Baris Bawah: Hak Cipta & Kebijakan Privasi */}
        <div className="footer-bottom-bar">
          <p>&copy; {currentYear} PT TechNova Solusindo Indonesia. Seluruh hak cipta dilindungi.</p>
          <div className="footer-legal-links">
            <a href="#privacy">Kebijakan Privasi</a>
            <span>•</span>
            <a href="#terms">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
