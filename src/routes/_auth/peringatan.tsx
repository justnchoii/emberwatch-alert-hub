import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Radio, Truck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";
import { can } from "@/lib/auth";
import { TINGKAT, type StatusPeringatan } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_auth/peringatan")({
  validateSearch: (search: Record<string, unknown>): { tingkat?: string } => {
    const t = search["tingkat"];
    return typeof t === "string" && t ? { tingkat: t } : {};
  },
  head: () => ({
    meta: [
      { title: "Peringatan Kebakaran — FireWatch" },
      { name: "description", content: "Daftar peringatan kebakaran beserta lokasi, tingkat bahaya, dan status penanganan." },
      { property: "og:title", content: "Peringatan Kebakaran — FireWatch" },
      { property: "og:description", content: "Daftar peringatan kebakaran beserta lokasi, tingkat bahaya, dan status penanganan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PeringatanPage,
});

const NEXT: Record<StatusPeringatan, { ke: StatusPeringatan; label: string } | null> = {
  Aktif: { ke: "Ditangani", label: "Kirim unit" },
  Ditangani: { ke: "Padam", label: "Tandai padam" },
  Padam: null,
};

const chip = "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors";

function PeringatanPage() {
  const { user, peringatan, setStatusPeringatan } = useApp();
  const { tingkat } = Route.useSearch();
  if (!user) return null;
  const bolehUbah = can(user.role, "ubah_status_peringatan");
  const daftar = tingkat ? peringatan.filter((p) => p.tingkat === tingkat) : peringatan;

  return (
    <>
      <PageHeader
        label="Peringatan"
        title="Titik api"
        desc={bolehUbah ? "Kirim unit dan perbarui status setiap kejadian." : "Semua peringatan kebakaran di wilayah kota."}
      />

      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Saring menurut tingkat">
        <Link
          to="/peringatan"
          search={{}}
          className={cn(chip, !tingkat ? "bg-fire border-transparent text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}
        >
          Semua
        </Link>
        {TINGKAT.map((t) => (
          <Link
            key={t}
            to="/peringatan"
            search={{ tingkat: t }}
            className={cn(chip, tingkat === t ? "bg-fire border-transparent text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}
          >
            {t}
          </Link>
        ))}
      </div>

      <ul className="grid gap-3">
        {daftar.map((p) => {
          const next = NEXT[p.status];
          return (
            <li
              key={p.id}
              className={cn(
                "rounded-lg border bg-card p-4 sm:p-5",
                p.status === "Aktif" && p.tingkat === "Kritis" ? "border-destructive/50" : "border-border",
              )}
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {p.id} · {p.waktu}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight">{p.judul}</h2>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <StatusBadge label={p.tingkat} />
                  <StatusBadge label={p.status} />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 shrink-0 text-primary" /> {p.lokasi}, {p.kecamatan}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Radio className="size-4 shrink-0 text-primary" /> {p.sumber}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="size-4 shrink-0 text-primary" /> {p.unit} unit damkar
                </span>
              </div>
              {bolehUbah && next ? (
                <div className="mt-4">
                  <Button
                    size="sm"
                    className="bg-fire font-semibold text-primary-foreground hover:opacity-90"
                    onClick={() => {
                      setStatusPeringatan(p.id, next.ke);
                      toast.success(`${p.id} kini berstatus ${next.ke}`);
                    }}
                  >
                    {next.label}
                  </Button>
                </div>
              ) : null}
            </li>
          );
        })}
        {daftar.length === 0 ? (
          <li className="rounded-lg border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            Tidak ada peringatan untuk tingkat ini.
          </li>
        ) : null}
      </ul>
    </>
  );
}
