/**
 * Komponen Kartu Layanan Satuan (ServicesCard)
 * Menerima props untuk ikon dinamis, judul, deskripsi, dan badge kategori.
 */
import { ArrowRightIcon } from './Icons';

export default function ServicesCard({ title, description, icon: Icon, badge, colorClass }) {
  return (
    <div className="service-card">
      <div className="service-card-header">
        {/* Kotak Ikon dengan Aksen Warna */}
        <div className={`service-icon-box ${colorClass}`}>
          <Icon className="service-icon" />
        </div>
        {/* Badge Label (Opsional) */}
        {badge && <span className="service-tag">{badge}</span>}
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      {/* Tautan Pelajari Selengkapnya */}
      <div className="service-link">
        <span>Pelajari Solusi</span>
        <ArrowRightIcon className="service-arrow" />
      </div>
    </div>
  );
}
