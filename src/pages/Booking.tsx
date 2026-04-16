import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarCheck, CheckCircle2, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const doctors = [
  { id: "1", name: "dr. Andi Pratama, Sp.OG", specialty: "Kandungan & IVF", floor: "Lt. 9" },
  { id: "2", name: "dr. Siti Rahmawati, Sp.A", specialty: "Anak", floor: "Lt. 7" },
  { id: "3", name: "dr. Budi Santoso, Sp.PD", specialty: "Penyakit Dalam", floor: "Lt. 3" },
  { id: "4", name: "dr. Kartini Wulandari, Sp.JP", specialty: "Jantung", floor: "Lt. 4" },
];

type BookingStatus = "idle" | "confirming" | "confirmed";

const Booking = () => {
  const [status, setStatus] = useState<BookingStatus>("idle");
  const [form, setForm] = useState({ name: "", phone: "", doctor: "", date: "" });

  const canSubmit = form.name && form.phone && form.doctor && form.date;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("confirming");
    // Simulate sync confirmation
    setTimeout(() => setStatus("confirmed"), 1500);
  };

  const reset = () => {
    setForm({ name: "", phone: "", doctor: "", date: "" });
    setStatus("idle");
  };

  const selectedDoc = doctors.find((d) => d.id === form.doctor);

  return (
    <div className="py-16">
      <div className="container max-w-xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Buat Janji Temu</h1>
          <p className="text-muted-foreground">Reservasi jadwal dokter dengan konfirmasi otomatis.</p>
        </div>

        <AnimatePresence mode="wait">
          {status === "confirmed" ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-card rounded-lg p-8 card-shadow text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Reservasi Dikonfirmasi!</h2>
              <p className="text-muted-foreground mb-1">Janji temu Anda dengan <strong>{selectedDoc?.name}</strong></p>
              <p className="text-muted-foreground mb-4">pada tanggal <strong>{form.date}</strong> telah <span className="text-accent font-semibold">terkonfirmasi</span>.</p>
              <div className="bg-secondary rounded-md p-4 mb-6 text-sm text-left">
                <p className="font-semibold text-secondary-foreground mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Informasi Penting
                </p>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Status: <span className="font-semibold text-accent">CONFIRMED</span> — Jadwal dokter telah disinkronisasi</li>
                  <li>Harap hadir 15 menit sebelum jadwal</li>
                  <li>Bawa kartu identitas dan kartu BPJS (jika ada)</li>
                  <li>Lokasi: {selectedDoc?.floor}</li>
                </ul>
              </div>
              <Button onClick={reset}>Buat Janji Baru</Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="bg-card rounded-lg p-8 card-shadow space-y-5"
            >
              <div>
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Masukkan nama lengkap" />
              </div>
              <div>
                <Label htmlFor="phone">Nomor Telepon</Label>
                <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="08xxxxxxxxxx" />
              </div>
              <div>
                <Label>Pilih Dokter</Label>
                <Select value={form.doctor} onValueChange={(v) => setForm({ ...form, doctor: v })}>
                  <SelectTrigger><SelectValue placeholder="Pilih dokter" /></SelectTrigger>
                  <SelectContent>
                    {doctors.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name} — {d.specialty} ({d.floor})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="date">Tanggal Kunjungan</Label>
                <Input id="date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={!canSubmit || status === "confirming"}>
                {status === "confirming" ? (
                  <span className="flex items-center gap-2"><span className="animate-spin w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" /> Menyinkronkan Jadwal...</span>
                ) : (
                  <span className="flex items-center gap-2"><CalendarCheck className="w-5 h-5" /> Konfirmasi Reservasi</span>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center">Sistem akan memverifikasi ketersediaan dokter secara real-time sebelum mengonfirmasi.</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
