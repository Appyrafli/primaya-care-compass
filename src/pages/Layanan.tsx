import { motion } from "framer-motion";
import ivfImg from "@/assets/ivf-center.jpg";
import roomImg from "@/assets/room-inpatient.jpg";
import saphireImg from "@/assets/room-saphire.jpg";

const services = [
  {
    title: "Primaya IVF Center",
    location: "Lantai 9",
    img: ivfImg,
    desc: "Klinik fertilitas lengkap dengan teknologi terkini untuk program bayi tabung (IVF). Ditangani oleh tim dokter spesialis kandungan dan reproduksi berpengalaman. Kami menyediakan konsultasi menyeluruh, pemeriksaan penunjang, hingga prosedur IVF dalam satu lokasi.",
    features: ["Konsultasi Fertilitas", "Inseminasi Intrauterin (IUI)", "Bayi Tabung (IVF/ICSI)", "Pembekuan Embrio"],
  },
  {
    title: "Fasilitas Rawat Inap",
    location: "Berbagai Lantai",
    img: roomImg,
    desc: "Kamar inap modern yang didesain untuk kenyamanan pasien. Setiap ruangan dilengkapi fasilitas toilet bersih, AC, TV, serta akses WiFi. Perawat kami terlatih dan selalu siap memberikan pelayanan terbaik 24 jam.",
    features: ["Kamar VIP & Suite", "Toilet Bersih Terawat", "Perawat 24 Jam", "Menu Nutrisi Sehat"],
  },
  {
    title: "Unit Anak — Ruang Saphire",
    location: "Lantai 7",
    img: saphireImg,
    desc: "Ruang perawatan khusus anak dengan desain ceria dan ramah anak. Dilengkapi area bermain dan didukung oleh dokter spesialis anak serta perawat pediatrik yang berpengalaman menangani pasien cilik.",
    features: ["Desain Ramah Anak", "Dokter Spesialis Anak", "Area Bermain", "Pendampingan Orang Tua"],
  },
];

const Layanan = () => (
  <div className="py-16">
    <div className="container">
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Layanan Unggulan Kami</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Primaya Hospital Makassar menyediakan layanan kesehatan menyeluruh dengan standar terbaik.</p>
      </div>

      <div className="space-y-16">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}
          >
            <div className="md:w-1/2">
              <img src={s.img} alt={s.title} className="rounded-lg w-full object-cover aspect-video" loading="lazy" width={1280} height={720} />
            </div>
            <div className="md:w-1/2">
              <span className="text-xs font-semibold text-accent uppercase tracking-wider">{s.location}</span>
              <h2 className="text-2xl font-bold mt-1 mb-3">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.features.map((f) => (
                  <span key={f} className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full font-medium">{f}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Layanan;
