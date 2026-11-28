/**
 * Komponen Tim Ahli (Team Section)
 * Memperkenalkan jajaran arsitek sistem, desainer, dan developer
 * dengan foto profil yang telah diselaraskan dengan nama dan gender masing-masing.
 */
import { motion } from 'framer-motion';

export default function TeamSection() {
  // Data profil pimpinan dan spesialis teknis
  const anggotaTim = [
    { 
      id: 1, 
      nama: 'Rian Pratama, M.Kom', 
      gender: 'Pria',
      peran: 'Chief Technology Officer', 
      spesialisasi: 'Cloud Architecture & Distributed Systems',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
    },
    { 
      id: 2, 
      nama: 'Sarah Amanda, S.Ds', 
      gender: 'Wanita',
      peran: 'Lead Product Designer', 
      spesialisasi: 'Design System & Interaction Experience',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    },
    { 
      id: 3, 
      nama: 'Farhan Maulana', 
      gender: 'Pria',
      peran: 'Principal Fullstack Engineer', 
      spesialisasi: 'React, Node.js & Microservices',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    },
    { 
      id: 4, 
      nama: 'Dina Kusuma, S.T', 
      gender: 'Wanita',
      peran: 'Mobile Solutions Architect', 
      spesialisasi: 'iOS Swift, Android Kotlin & Flutter',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    },
  ];

  return (
    <section className="section team-section" id="team">
      <div className="section-container">
        {/* Header Bagian Tim */}
        <div className="section-header">
          <span className="section-tag">Talenta Ahli</span>
          <h2 className="section-title">Dipimpin oleh Para Profesional Berpengalaman</h2>
          <p className="section-subtitle">
            Kombinasi desainer visioner dan perekayasa perangkat lunak handal yang siap menghidupkan visi produk digital Anda.
          </p>
        </div>

        {/* Grid Kartu Profil Anggota Tim */}
        <div className="team-grid">
          {anggotaTim.map((anggota, index) => (
            <motion.div
              className="team-card"
              key={anggota.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="team-avatar-wrapper">
                <img 
                  src={anggota.avatar} 
                  alt={anggota.nama} 
                  className="team-avatar-img"
                  loading="lazy"
                />
                <div className="team-avatar-border"></div>
              </div>
              <h3 className="team-name">{anggota.nama}</h3>
              <p className="team-role">{anggota.peran}</p>
              <p className="team-spec">{anggota.spesialisasi}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
