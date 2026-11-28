/**
 * Komponen Keunggulan (Why Us Section)
 * Menguraikan pilar keunggulan dan diferensiasi utama TechNova dibanding kompetitor.
 */
import { motion } from 'framer-motion';
import { ZapIcon, ShieldCheckIcon, CheckCircleIcon } from './Icons';

export default function WhyUsSection() {
  // Data keunggulan utama
  const keunggulan = [
    {
      id: 1,
      icon: ZapIcon,
      title: 'Kinerja Cepat & Terukur',
      desc: 'Dibangun dengan teknologi modern (React, Vite, Node, Cloud Native) untuk memastikan waktu muat super cepat dan performa maksimal.'
    },
    {
      id: 2,
      icon: ShieldCheckIcon,
      title: 'Keamanan Tingkat Enterprise',
      desc: 'Setiap baris kode dan arsitektur database dirancang dengan standar enkripsi tinggi untuk melindungi data penting bisnis Anda.'
    },
    {
      id: 3,
      icon: CheckCircleIcon,
      title: 'Transparansi & Metodologi Agile',
      desc: 'Sprint berkala, pelaporan progres waktu nyata, dan komunikasi intensif memastikan hasil akhir sesuai visi Anda.'
    }
  ];

  return (
    <section className="section why-us-section" id="why-us">
      <div className="section-container">
        <div className="why-us-grid">
          {/* Sisi Kiri: Deskripsi & Checklist Jaminan */}
          <div className="why-us-text-side">
            <span className="section-tag">Mengapa TechNova?</span>
            <h2 className="section-title text-left">Standar Rekayasa Tinggi untuk Hasil yang Berkelanjutan</h2>
            <p className="section-subtitle text-left">
              Kami bukan sekadar vendor pembuat website biasa. Kami adalah mitra teknologi strategis yang mendedikasikan keahlian rekayasa untuk kesuksesan jangka panjang produk digital Anda.
            </p>
            <div className="why-us-checklist">
              <div className="check-item">
                <CheckCircleIcon className="check-icon" />
                <span>Kode bersih, terdokumentasi, dan mudah dipelihara</span>
              </div>
              <div className="check-item">
                <CheckCircleIcon className="check-icon" />
                <span>Dukungan teknis purna jual dan monitoring 24/7</span>
              </div>
              <div className="check-item">
                <CheckCircleIcon className="check-icon" />
                <span>Garansi bug-free deployment & SLA terjamin</span>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Kartu Fitur Keunggulan */}
          <div className="why-us-cards-side">
            {keunggulan.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={item.id}
                  className="why-card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <div className="why-card-icon">
                    <Icon className="icon-svg" />
                  </div>
                  <div>
                    <h4 className="why-card-title">{item.title}</h4>
                    <p className="why-card-desc">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
