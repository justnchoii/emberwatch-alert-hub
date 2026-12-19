import { createFileRoute, Link } from "@tanstack/react-router";
import { BellRing, Cpu, FileWarning, Flame, Siren } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { useApp } from "@/hooks/use-app";
import { KEJADIAN_MINGGUAN } from "@/lib/mock-data";

export const Route = createFileRoute("/_auth/dashboard")({
  head: () => ({
    meta: [
      { title: "Dasbor — FireWatch" },
      { name: "description", content: "Ringkasan peringatan kebakaran aktif, laporan warga, dan kondisi sensor hari ini." },
      { property: "og:title", content: "Dasbor — FireWatch" },
      { property: "og:description", content: "Ringkasan peringatan kebakaran aktif, laporan warga, dan kondisi sensor hari ini." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user, peringatan, laporan, sensor } = useApp();
  if (!user) return null;
  const isAdmin = user.role === "admin";

  const belumPadam = peringatan.filter((p) => p.status !== "Padam");
  const kritis = belumPadam.filter((p) => p.tingkat === "Kritis").length;
  const menunggu = laporan.filter((l) => l.status === "Menunggu").length;
  const laporanSaya = laporan.filter((l) => l.pelapor === user.nama).length;
  const online = sensor.filter((s) => s.aktif).length;
  const diArea = belumPadam.filter((p) => p.kecamatan === user.area);
  const maks = Math.max(...KEJADIAN_MINGGUAN.map((k) => k.jumlah));

  const stats = [
    { label: "Peringatan belum padam", nilai: belumPadam.length, icon: BellRing },
    { label: "Tingkat kritis", nilai: kritis, icon: Siren },
    isAdmin
      ? { label: "Laporan menunggu", nilai: menunggu, icon: FileWarning }
      : { label: "Laporan saya", nilai: laporanSaya, icon: FileWarning },
    { label: "Sensor online", nilai: `${online}/${sensor.length}`, icon: Cpu },
  ];

  return (
    <>
      <PageHeader
        label={isAdmin ? "Pusat komando" : `Area ${user.area}`}
        title={`Halo, ${user.nama.split(" ")[0] ?? ""}`}
        desc={isAdmin ? "Ringkasan seluruh wilayah per 19 Des 2026, 12.15 WITA." : "Kondisi kebakaran di sekitar Anda per 19 Des 2026, 12.15 WITA."}
      />

      {!isAdmin && diArea.length > 0 ? (
        <div role="alert" className="bg-fire shadow-ember mb-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg p-4 text-primary-foreground">
          <Flame className="flicker size-8" />
          <div className="min-w-0">
            <p className="font-display text-2xl font-bold uppercase leading-tight">
              {diArea.length} peringatan di {user.area}
            </p>
            <p className="text-sm font-medium">Jauhi lokasi, ikuti arahan petugas, dan hubungi 113 bila butuh bantuan.</p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-card p-4">
            <s.icon className="size-5 text-primary" />
            <p className="mt-3 font-display text-5xl font-bold leading-none">{s.nilai}</p>
            <p className="mt-1.5 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold uppercase">Peringatan terbaru</h2>
            <Link to="/peringatan" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Lihat semua
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {belumPadam.slice(0, 5).map((p) => (
              <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{p.judul}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {p.kecamatan} · {p.waktu}
                  </p>
                </div>
                <StatusBadge label={p.tingkat} />
              </li>
            ))}
            {belumPadam.length === 0 ? <li className="py-6 text-sm text-muted-foreground">Tidak ada peringatan aktif.</li> : null}
          </ul>
        </section>

        <section className="rounded-lg border border-border bg-card p-5">
          <h2 className="text-2xl font-bold uppercase">Kejadian 7 hari</h2>
          <p className="text-xs text-muted-foreground">Total {KEJADIAN_MINGGUAN.reduce((a, k) => a + k.jumlah, 0)} kejadian</p>
          <div className="mt-5 flex h-44 items-end gap-2" role="img" aria-label="Grafik jumlah kejadian per hari selama tujuh hari terakhir">
            {KEJADIAN_MINGGUAN.map((k) => (
              <div key={k.hari} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="font-mono text-[11px] text-muted-foreground">{k.jumlah}</span>
                <div className="bg-fire w-full rounded-t-sm" style={{ height: `${(k.jumlah / maks) * 80}%` }} />
                <span className="font-mono text-[11px] uppercase text-muted-foreground">{k.hari}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
