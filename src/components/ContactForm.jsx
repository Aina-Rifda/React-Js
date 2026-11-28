/**
 * Komponen Formulir Kontak & Konsultasi (ContactForm)
 * Dilengkapi dengan state management formulir, validasi input, 
 * feedback state sukses, dan panel informasi kontak kantor.
 */
import { useState } from 'react';
import { MailIcon, MapPinIcon, PhoneIcon, CheckCircleIcon } from './Icons';

export default function ContactForm() {
  // State untuk menyimpan nilai input formulir
  const [formData, setFormData] = useState({ 
    nama: '', 
    email: '', 
    layanan: 'Web Development',
    pesan: '' 
  });
  // State untuk menandai status pengiriman formulir
  const [submitted, setSubmitted] = useState(false);

  // Menangani perubahan data input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Menangani submit formulir dan validasi data
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nama && formData.email && formData.pesan) {
      setSubmitted(true);
    } else {
      alert('Mohon lengkapi semua kolom yang wajib diisi.');
    }
  };

  return (
    <div className="contact-layout">
      {/* Sisi Kiri: Informasi Kontak Kantor & Jam Kerja */}
      <div className="contact-info-panel">
        <span className="section-tag">Konsultasi Gratis</span>
        <h2 className="contact-title">Mulai Diskusi Proyek Digital Anda Hari Ini</h2>
        <p className="contact-desc">
          Ceritakan tantangan bisnis atau ide produk Anda. Tim arsitek perangkat lunak kami siap memberikan konsultasi awal dan estimasi solusi tanpa biaya.
        </p>

        <div className="contact-details">
          <div className="contact-detail-item">
            <div className="contact-icon-bubble">
              <MailIcon className="icon-svg" />
            </div>
            <div>
              <span className="contact-detail-label">Email Resmi</span>
              <a href="mailto:halo@technova.id" className="contact-detail-value">halo@technova.id</a>
            </div>
          </div>

          <div className="contact-detail-item">
            <div className="contact-icon-bubble">
              <PhoneIcon className="icon-svg" />
            </div>
            <div>
              <span className="contact-detail-label">WhatsApp & Telepon</span>
              <span className="contact-detail-value">+62 21 5088 7200</span>
            </div>
          </div>

          <div className="contact-detail-item">
            <div className="contact-icon-bubble">
              <MapPinIcon className="icon-svg" />
            </div>
            <div>
              <span className="contact-detail-label">Kantor Utama</span>
              <span className="contact-detail-value">Cyber 2 Tower Lt. 18, HR Rasuna Said, Jakarta Selatan</span>
            </div>
          </div>
        </div>

        <div className="contact-guarantee">
          <CheckCircleIcon className="guarantee-icon" />
          <span>Respon cepat dalam waktu kurang dari 24 jam kerja.</span>
        </div>
      </div>

      {/* Sisi Kanan: Formulir Interaktif / State Sukses */}
      <div className="contact-form-panel">
        {submitted ? (
          <div className="contact-success-state">
            <div className="success-icon-wrap">
              <CheckCircleIcon className="success-icon" />
            </div>
            <h3>Permintaan Terkirim!</h3>
            <p>
              Terima kasih, <strong>{formData.nama}</strong>. Proposal awal dan jadwal diskusi telah dijadwalkan. Tim kami akan menghubungi ke email <strong>{formData.email}</strong>.
            </p>
            <button 
              className="btn-secondary" 
              onClick={() => {
                setSubmitted(false);
                setFormData({ nama: '', email: '', layanan: 'Web Development', pesan: '' });
              }}
            >
              Kirim Pesan Lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modern-form">
            <h3 className="form-heading">Kirimkan Pesan</h3>
            
            <div className="form-group">
              <label htmlFor="nama">Nama Lengkap *</label>
              <input 
                id="nama"
                type="text" 
                name="nama" 
                placeholder="Contoh: Budi Santoso" 
                value={formData.nama} 
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Perusahaan *</label>
              <input 
                id="email"
                type="email" 
                name="email" 
                placeholder="budi@perusahaan.com" 
                value={formData.email} 
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="layanan">Kebutuhan Solusi</label>
              <select 
                id="layanan"
                name="layanan"
                value={formData.layanan}
                onChange={handleChange}
                className="form-input form-select"
              >
                <option value="Web & Cloud Engineering">Web & Cloud Engineering</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="UI/UX Product Design">UI/UX Product Design</option>
                <option value="AI & Automation">AI & Workflow Automation</option>
                <option value="Cloud & DevOps">Cloud Infrastructure & DevOps</option>
                <option value="Other">Konsultasi Lainnya</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="pesan">Deskripsi Kebutuhan Proyek *</label>
              <textarea 
                id="pesan"
                name="pesan" 
                placeholder="Ceritakan target, ruang lingkup, atau estimasi linimasa proyek Anda..." 
                value={formData.pesan} 
                onChange={handleChange}
                required
                rows={4}
                className="form-input form-textarea"
              />
            </div>

            <button type="submit" className="btn-primary btn-block">
              Kirim Permintaan Konsultasi
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
