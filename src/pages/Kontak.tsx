import { Phone, Mail, MapPin, Clock, Navigation } from "lucide-react";
import { motion } from "framer-motion";

const Kontak = () => (
  <div className="py-16">
    <div className="container">
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Kontak & Lokasi</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Hubungi kami atau kunjungi langsung Primaya Hospital Makassar.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="bg-card rounded-lg p-6 card-shadow space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2"><Navigation className="w-5 h-5 text-primary" /> Informasi Kontak</h2>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-3"><MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Jl. Boulevard Ruko Golden 8 No. 1, Panakkukang, Makassar, Sulawesi Selatan 90231</p>
              <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-primary shrink-0" /> (0411) 123-4567</p>
              <p className="flex items-center gap-3"><Mail className="w-5 h-5 text-primary shrink-0" /> info@primayamakassar.co.id</p>
              <p className="flex items-center gap-3"><Clock className="w-5 h-5 text-primary shrink-0" /> <strong>Buka 24 Jam</strong> — IGD, Rawat Inap, Farmasi</p>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6 card-shadow">
            <h2 className="text-xl font-bold mb-3">Petunjuk Arah Masuk</h2>
            <ul className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
              <li>Dari Jl. Boulevard, ambil arah ke Ruko Golden 8</li>
              <li>Ikuti rambu rumah sakit setelah pos keamanan</li>
              <li>Parkir tersedia di area depan gedung utama</li>
              <li>Masuk melalui pintu utama lobby lantai 1</li>
              <li>Langsung menuju resepsionis untuk pendaftaran</li>
            </ul>
            <p className="text-xs text-accent font-medium mt-3">💡 Tip: Akses masuk kendaraan hanya dari sisi timur gedung.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-lg overflow-hidden card-shadow h-[400px] md:h-full min-h-[400px]"
        >
          <iframe
            title="Lokasi Primaya Hospital Makassar"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.7!2d119.44!3d-5.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPrimaya+Hospital+Makassar!5e0!3m2!1sen!2sid!4v1700000000000"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </div>
  </div>
);

export default Kontak;
