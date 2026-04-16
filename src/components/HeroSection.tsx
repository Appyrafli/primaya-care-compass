import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarCheck, Stethoscope } from "lucide-react";
import heroImg from "@/assets/hero-hospital.jpg";
import { motion } from "framer-motion";

const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImg} alt="Primaya Hospital Makassar" className="w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 hero-gradient opacity-80" />
    </div>
    <div className="container relative z-10 py-24 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl text-primary-foreground"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
          Kesehatan Keluarga,<br />Prioritas Kami
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
          Layanan kesehatan modern 24 jam dengan tenaga medis profesional di jantung kota Makassar.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild size="lg" variant="secondary" className="font-semibold text-base">
            <Link to="/booking"><CalendarCheck className="w-5 h-5 mr-2" /> Buat Janji Temu</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-semibold text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <Link to="/layanan"><Stethoscope className="w-5 h-5 mr-2" /> Layanan Kami</Link>
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
