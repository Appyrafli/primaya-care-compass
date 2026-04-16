import { motion } from "framer-motion";
import { Building2, Landmark, UtensilsCrossed, CreditCard, ArrowUpDown } from "lucide-react";

const floors = [
  { floor: "Lt. 1", name: "Lobby & Pendaftaran", desc: "Resepsionis, apotek, area tunggu, ATM" },
  { floor: "Lt. 2-5", name: "Rawat Inap Umum", desc: "Kamar standar, VIP, dan suite" },
  { floor: "Lt. 7", name: "Ruang Saphire — Unit Anak", desc: "Perawatan pediatrik & area bermain" },
  { floor: "Lt. 9", name: "Primaya IVF Center", desc: "Klinik fertilitas & laboratorium IVF" },
];

const facilities = [
  { icon: CreditCard, title: "ATM Center", desc: "ATM Bank Panin & Bank Mega tersedia di area lobby lantai 1." },
  { icon: UtensilsCrossed, title: "Restoran Seafood Buguri", desc: "Nikmati sajian seafood segar untuk keluarga yang menemani pasien." },
  { icon: Building2, title: "Area Parkir Luas", desc: "Parkir kendaraan roda 2 & 4 dengan akses langsung ke lobby rumah sakit." },
  { icon: Landmark, title: "Musholla", desc: "Tempat ibadah yang bersih dan nyaman untuk pasien dan pengunjung." },
];

const Fasilitas = () => (
  <div className="py-16">
    <div className="container">
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Direktori Fasilitas</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Panduan lengkap fasilitas dan navigasi lantai di Primaya Hospital Makassar.</p>
      </div>

      {/* Floor Directory */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <ArrowUpDown className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold">Navigasi Lantai</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {floors.map((f, i) => (
            <motion.div
              key={f.floor}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-lg p-6 card-shadow border-l-4 border-primary"
            >
              <span className="text-xs font-bold text-primary uppercase">{f.floor}</span>
              <h3 className="font-heading font-bold mt-1 mb-1">{f.name}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Other Facilities */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Fasilitas Pendukung</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {facilities.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 bg-card rounded-lg p-6 card-shadow"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <f.icon className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Fasilitas;
