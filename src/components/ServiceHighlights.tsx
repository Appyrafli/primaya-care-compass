import { Link } from "react-router-dom";
import { Baby, Bed, Heart } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Baby,
    title: "Primaya IVF Center",
    desc: "Program bayi tabung dengan teknologi terkini di lantai 9 oleh tim spesialis fertilitas berpengalaman.",
    link: "/layanan",
  },
  {
    icon: Bed,
    title: "Rawat Inap Premium",
    desc: "Kamar inap bersih dan nyaman dengan fasilitas toilet modern serta perawat yang ramah dan sigap.",
    link: "/layanan",
  },
  {
    icon: Heart,
    title: "Unit Anak (Saphire)",
    desc: "Ruang perawatan anak di lantai 7 dengan suasana ceria yang membuat si kecil nyaman selama perawatan.",
    link: "/layanan",
  },
];

const ServiceHighlights = () => (
  <section className="section-gradient py-20">
    <div className="container">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Layanan Unggulan</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">Kami hadir dengan layanan terbaik untuk setiap anggota keluarga Anda.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
          >
            <Link
              to={s.link}
              className="block bg-card rounded-lg p-8 card-shadow hover:card-shadow-hover transition-shadow duration-300 h-full"
            >
              <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center mb-5">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServiceHighlights;
