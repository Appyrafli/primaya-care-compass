import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, MessageSquarePlus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "Pelayanan Medis",
  "Kebersihan",
  "Manajemen Parkir",
  "Barang Tertinggal",
  "Aplikasi & Booking",
  "Saran Umum",
];

const Feedback = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", category: "", message: "" });

  const canSubmit = form.name && form.category && form.message;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSent(true);
  };

  return (
    <div className="py-16">
      <div className="container max-w-xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Portal Feedback</h1>
          <p className="text-muted-foreground">Saran dan pengaduan Anda sangat berarti untuk peningkatan layanan kami.</p>
        </div>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-card rounded-lg p-8 card-shadow text-center">
              <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Terima Kasih!</h2>
              <p className="text-muted-foreground mb-4">Feedback Anda telah kami terima. Tim kami akan menindaklanjuti secepatnya.</p>
              <Button onClick={() => { setSent(false); setForm({ name: "", email: "", category: "", message: "" }); }}>Kirim Feedback Lain</Button>
            </motion.div>
          ) : (
            <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="bg-card rounded-lg p-8 card-shadow space-y-5">
              <div>
                <Label htmlFor="fb-name">Nama</Label>
                <Input id="fb-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama Anda" />
              </div>
              <div>
                <Label htmlFor="fb-email">Email (opsional)</Label>
                <Input id="fb-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
              </div>
              <div>
                <Label>Kategori</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue placeholder="Pilih kategori" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="fb-msg">Pesan</Label>
                <Textarea id="fb-msg" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tulis saran, pengaduan, atau apresiasi Anda..." />
              </div>
              <Button type="submit" className="w-full" size="lg" disabled={!canSubmit}>
                <MessageSquarePlus className="w-5 h-5 mr-2" /> Kirim Feedback
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Feedback;
