import { createFileRoute } from "@tanstack/react-router";
import { BatteryMedium, Thermometer, Wind } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Switch } from "@/components/ui/switch";
import { useApp } from "@/hooks/use-app";
import { can } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_auth/sensor")({
  head: () => ({
    meta: [
      { title: "Sensor Kebakaran — FireWatch" },
      { name: "description", content: "Pantau suhu, kadar asap, dan baterai setiap sensor kebakaran yang terpasang." },
      { property: "og:title", content: "Sensor Kebakaran — FireWatch" },
      { property: "og:description", content: "Pantau suhu, kadar asap, dan baterai setiap sensor kebakaran yang terpasang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SensorPage,
});

function SensorPage() {
  const { user, sensor, toggleSensor } = useApp();
  if (!user) return null;
  const bolehKelola = can(user.role, "kelola_sensor");
  const daftar = bolehKelola ? sensor : sensor.filter((s) => s.kecamatan === user.area);

  return (
    <>
      <PageHeader
        label="Sensor"
        title={bolehKelola ? "Semua sensor" : `Sensor ${user.area}`}
        desc={bolehKelola ? "Nyalakan atau matikan sensor dan pantau bacaannya." : "Bacaan sensor yang terpasang di area Anda."}
      />
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {daftar.map((s) => (
          <li
            key={s.id}
            className={cn(
              "rounded-lg border bg-card p-4 sm:p-5",
              s.status === "Bahaya" ? "border-destructive/50 shadow-ember" : "border-border",
              !s.aktif && "opacity-70",
            )}
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-muted-foreground">{s.id} · Sensor {s.tipe.toLowerCase()}</p>
                <h2 className="mt-1 truncate text-2xl font-semibold leading-tight">{s.nama}</h2>
                <p className="text-xs text-muted-foreground">{s.kecamatan}</p>
              </div>
              <StatusBadge label={s.status} />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: Thermometer, nilai: s.aktif ? `${s.suhu}°C` : "—", label: "Suhu" },
                { icon: Wind, nilai: s.aktif ? `${s.asap}` : "—", label: "Asap ppm" },
                { icon: BatteryMedium, nilai: `${s.baterai}%`, label: "Baterai" },
              ].map((m) => (
                <div key={m.label} className="rounded-md bg-muted/60 p-2.5">
                  <m.icon className="mx-auto size-4 text-primary" />
                  <dd className="mt-1 font-mono text-base font-medium">{m.nilai}</dd>
                  <dt className="text-[11px] text-muted-foreground">{m.label}</dt>
                </div>
              ))}
            </dl>
            {bolehKelola ? (
              <label className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3 text-sm">
                <span className="text-muted-foreground">Sensor {s.aktif ? "menyala" : "mati"}</span>
                <Switch checked={s.aktif} onCheckedChange={() => toggleSensor(s.id)} aria-label={`Nyalakan sensor ${s.id}`} />
              </label>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}
