import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ibu Aisyah",
    text: "Ruang Saphire di lantai 7 sangat nyaman untuk anak saya. Perawatnya sangat ramah dan perhatian. Terima kasih Primaya!",
    rating: 5,
    context: "Pasien Unit Anak",
  },
  {
    name: "Bapak Rizal",
    text: "Kamar inap yang sangat bersih, termasuk toiletnya. Perawat-perawatnya sigap dan pelayanannya cepat. Recommended!",
    rating: 5,
    context: "Rawat Inap",
  },
  {
    name: "Ibu Dwi & Suami",
    text: "Program IVF di Primaya Makassar memberikan harapan baru bagi kami. Tim dokter sangat profesional dan komunikatif.",
    rating: 5,
    context: "Pasien IVF",
  },
];

const TestimonialSection = () => (
  <section className="py-20">
    <div className="container">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Testimoni Pasien</h2>
        <p className="text-muted-foreground">Pengalaman nyata dari keluarga yang mempercayakan kesehatan mereka kepada kami.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-card rounded-lg p-6 card-shadow"
          >
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm leading-relaxed mb-4 text-foreground/90">"{t.text}"</p>
            <div>
              <p className="font-heading font-semibold text-sm">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.context}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialSection;
