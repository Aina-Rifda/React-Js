/**
 * Komponen Daftar Layanan (Services Section)
 * Menyajikan 6 pilar layanan rekayasa perangkat lunak utama TechNova
 * dengan kartu interaktif dan ikon vektor.
 */
import { motion } from 'framer-motion';
import ServicesCard from './ServicesCard';
import { 
  CodeIcon, 
  SmartphoneIcon, 
  PaletteIcon, 
  CpuIcon, 
  CloudIcon, 
  ShieldCheckIcon 
} from './Icons';

export default function ServicesSection() {
  // Data master layanan teknologi yang ditawarkan
  const dataLayanan = [
    {
      id: 1,
      title: 'Web & Cloud Engineering',
      description: 'Pengembangan web berskala besar, arsitektur microservices, dan sistem SaaS dengan latensi ultra rendah.',
      icon: CodeIcon,
      badge: 'Populer',
      colorClass: 'icon-indigo'
    },
    {
      id: 2,
      title: 'Mobile App Ecosystem',
      description: 'Aplikasi mobile native & cross-platform untuk iOS dan Android dengan pengalaman pengguna yang mulus dan intuitif.',
      icon: SmartphoneIcon,
      badge: 'High Growth',
      colorClass: 'icon-violet'
    },
    {
      id: 3,
      title: 'UI/UX & Product Design',
      description: 'Riset pengguna mendalam, pembuatan wireframe, prototyping interaktif, serta implementasi Design System terstandar.',
      icon: PaletteIcon,
      badge: null,
      colorClass: 'icon-pink'
    },
    {
      id: 4,
      title: 'AI & Workflow Automation',
      description: 'Integrasi model AI terkini, otomatisasi proses bisnis, dan chatbot pintar untuk melipatgandakan efisiensi operasional.',
      icon: CpuIcon,
      badge: 'Next-Gen',
      colorClass: 'icon-amber'
    },
    {
      id: 5,
      title: 'Cloud Infrastructure & DevOps',
      description: 'Implementasi CI/CD otomatis, containerization dengan Docker & Kubernetes, dan optimasi biaya infrastruktur cloud.',
      icon: CloudIcon,
      badge: null,
      colorClass: 'icon-cyan'
    },
    {
      id: 6,
      title: 'Cybersecurity & Audit',
      description: 'Proteksi data menyeluruh, audit kerentanan sistem, dan pemenuhan standar regulasi keamanan digital enterprise.',
      icon: ShieldCheckIcon,
      badge: 'Enterprise',
      colorClass: 'icon-emerald'
    },
  ];

  return (
    <section className="section services-section" id="services">
      <div className="section-container">
        {/* Header Bagian Layanan */}
        <div className="section-header">
          <span className="section-tag">Layanan Terpadu</span>
          <h2 className="section-title">Keahlian Teknologi untuk Segala Kebutuhan</h2>
          <p className="section-subtitle">
            Kami menghadirkan rangkaian solusi teknologi menyeluruh untuk membantu bisnis bertumbuh cepat, aman, dan terukur.
          </p>
        </div>

        {/* Grid Kartu Layanan */}
        <div className="services-grid">
          {dataLayanan.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <ServicesCard 
                title={item.title} 
                description={item.description} 
                icon={item.icon}
                badge={item.badge}
                colorClass={item.colorClass}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
