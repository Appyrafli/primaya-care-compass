import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 className="font-heading font-bold text-lg mb-4">Primaya Hospital Makassar</h3>
        <p className="text-sm opacity-80 leading-relaxed">
          Memberikan pelayanan kesehatan terbaik dengan fasilitas modern dan tenaga medis profesional untuk keluarga Anda.
        </p>
      </div>
      <div>
        <h4 className="font-heading font-semibold mb-4">Navigasi</h4>
        <div className="flex flex-col gap-2 text-sm opacity-80">
          <Link to="/layanan" className="hover:opacity-100 transition-opacity">Layanan Unggulan</Link>
          <Link to="/fasilitas" className="hover:opacity-100 transition-opacity">Direktori Fasilitas</Link>
          <Link to="/booking" className="hover:opacity-100 transition-opacity">Buat Janji Temu</Link>
          <Link to="/feedback" className="hover:opacity-100 transition-opacity">Portal Feedback</Link>
        </div>
      </div>
      <div>
        <h4 className="font-heading font-semibold mb-4">Kontak</h4>
        <div className="flex flex-col gap-3 text-sm opacity-80">
          <span className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /> Jl. Boulevard Ruko Golden 8 No. 1, Makassar, Sulawesi Selatan</span>
          <span className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> (0411) 123-4567</span>
          <span className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> info@primayamakassar.co.id</span>
          <span className="flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" /> Buka 24 Jam</span>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10 py-4">
      <p className="text-center text-xs opacity-60">© 2026 Primaya Hospital Makassar. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
