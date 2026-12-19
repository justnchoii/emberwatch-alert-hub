import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Check, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/hooks/use-app";
import { can } from "@/lib/auth";
import { KECAMATAN, TINGKAT, type Tingkat } from "@/lib/mock-data";

export const Route = createFileRoute("/_auth/laporan")({
  head: () => ({
    meta: [
      { title: "Laporan Kebakaran — FireWatch" },
      { name: "description", content: "Laporkan kebakaran di sekitar Anda dan pantau status verifikasi laporan." },
      { property: "og:title", content: "Laporan Kebakaran — FireWatch" },
      { property: "og:description", content: "Laporkan kebakaran di sekitar Anda dan pantau status verifikasi laporan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LaporanPage,
});

function LaporanPage() {
  const { user, laporan, tambahLaporan, setStatusLaporan } = useApp();
  const [open, setOpen] = useState(false);
  const [kecamatan, setKecamatan] = useState("");
  const [tingkat, setTingkat] = useState<Tingkat>("Sedang");
  const [alamat, setAlamat] = useState("");
  const [keterangan, setKeterangan] = useState("");
  if (!user) return null;

  const bolehBuat = can(user.role, "buat_laporan");
  const bolehVerifikasi = can(user.role, "verifikasi_laporan");
  const daftar = bolehVerifikasi ? laporan : laporan.filter((l) => l.pelapor === user.nama);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    tambahLaporan({ kecamatan: kecamatan || user.area, tingkat, alamat: alamat.trim(), keterangan: keterangan.trim() });
    toast.success("Laporan terkirim dan menunggu verifikasi");
    setOpen(false);
    setAlamat("");
    setKeterangan("");
  }

  return (
    <>
      <PageHeader
        label="Laporan"
        title={bolehVerifikasi ? "Laporan warga" : "Laporan saya"}
        desc={bolehVerifikasi ? "Periksa dan verifikasi laporan yang masuk dari warga." : "Laporkan kebakaran yang Anda lihat. Petugas akan memeriksanya."}
      >
        {bolehBuat ? (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-fire shadow-ember h-11 font-semibold text-primary-foreground hover:opacity-90">
                <Plus className="size-4" /> Laporkan kebakaran
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-display text-3xl uppercase">Laporkan kebakaran</DialogTitle>
                <DialogDescription>Isi lokasi dan apa yang Anda lihat sejelas mungkin.</DialogDescription>
              </DialogHeader>
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="kecamatan">Kecamatan</Label>
                    <Select value={kecamatan || user.area} onValueChange={setKecamatan}>
                      <SelectTrigger id="kecamatan" className="w-full"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {KECAMATAN.map((k) => <SelectItem key={k} value={k}>{k}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tingkat">Tingkat bahaya</Label>
                    <Select value={tingkat} onValueChange={(v) => setTingkat(v as Tingkat)}>
                      <SelectTrigger id="tingkat" className="w-full"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {TINGKAT.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alamat">Alamat</Label>
                  <Input id="alamat" required maxLength={120} value={alamat} onChange={(e) => setAlamat(e.target.value)} placeholder="Jl. Boulevard No. 12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="keterangan">Keterangan</Label>
                  <Textarea id="keterangan" required maxLength={400} rows={3} value={keterangan} onChange={(e) => setKeterangan(e.target.value)} placeholder="Apa yang terbakar, seberapa besar apinya, adakah korban?" />
                </div>
                <Button type="submit" className="bg-fire h-11 w-full font-semibold text-primary-foreground hover:opacity-90">Kirim laporan</Button>
              </form>
            </DialogContent>
          </Dialog>
        ) : null}
      </PageHeader>

      <ul className="grid gap-3 md:grid-cols-2">
        {daftar.map((l) => (
          <li key={l.id} className="flex flex-col rounded-lg border border-border bg-card p-4 sm:p-5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-muted-foreground">{l.id} · {l.waktu}</p>
                <h2 className="mt-1 truncate text-2xl font-semibold leading-tight">{l.alamat}</h2>
                <p className="text-xs text-muted-foreground">{l.kecamatan} · oleh {l.pelapor}</p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <StatusBadge label={l.tingkat} />
                <StatusBadge label={l.status} />
              </div>
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{l.keterangan}</p>
            {bolehVerifikasi && l.status === "Menunggu" ? (
              <div className="mt-4 flex gap-2">
                <Button size="sm" className="bg-fire font-semibold text-primary-foreground hover:opacity-90" onClick={() => { setStatusLaporan(l.id, "Terverifikasi"); toast.success(`${l.id} diverifikasi`); }}>
                  <Check className="size-4" /> Verifikasi
                </Button>
                <Button size="sm" variant="outline" onClick={() => { setStatusLaporan(l.id, "Ditolak"); toast(`${l.id} ditolak`); }}>
                  <X className="size-4" /> Tolak
                </Button>
              </div>
            ) : null}
          </li>
        ))}
        {daftar.length === 0 ? (
          <li className="rounded-lg border border-dashed border-border p-10 text-center text-sm text-muted-foreground md:col-span-2">Belum ada laporan.</li>
        ) : null}
      </ul>
    </>
  );
}
