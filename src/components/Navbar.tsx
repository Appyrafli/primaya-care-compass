import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Beranda", path: "/" },
  { label: "Layanan", path: "/layanan" },
  { label: "Fasilitas", path: "/fasilitas" },
  { label: "Booking", path: "/booking" },
  { label: "Kontak", path: "/kontak" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="hero-gradient text-primary-foreground text-sm py-2">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Buka 24 Jam</span>
            <span className="hidden sm:flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> (0411) 123-4567</span>
          </div>
          <Link to="/feedback" className="hover:underline">Portal Feedback</Link>
        </div>
      </div>

      {/* Main nav */}
      <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="font-heading font-extrabold text-xl tracking-tight text-primary">
            Primaya<span className="text-accent"> Hospital</span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === l.path
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Button asChild size="sm" className="ml-2">
              <Link to="/booking">Buat Janji Temu</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t bg-card pb-4">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                onClick={() => setOpen(false)}
                className={`block px-6 py-3 text-sm font-medium ${
                  location.pathname === l.path
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="px-6 pt-2">
              <Button asChild className="w-full" size="sm">
                <Link to="/booking" onClick={() => setOpen(false)}>Buat Janji Temu</Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
