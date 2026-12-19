import { cn } from "@/lib/utils";

const TONES = {
  bahaya: "border-destructive/40 bg-destructive/15 text-destructive",
  api: "border-primary/40 bg-primary/15 text-primary",
  waspada: "border-warning/40 bg-warning/15 text-warning",
  aman: "border-success/40 bg-success/15 text-success",
  netral: "border-border bg-muted text-muted-foreground",
} as const;

const MAP: Record<string, keyof typeof TONES> = {
  Kritis: "bahaya",
  Tinggi: "api",
  Sedang: "waspada",
  Rendah: "aman",
  Aktif: "bahaya",
  Ditangani: "waspada",
  Padam: "aman",
  Menunggu: "waspada",
  Terverifikasi: "aman",
  Ditolak: "netral",
  Bahaya: "bahaya",
  Waspada: "waspada",
  Normal: "aman",
  Offline: "netral",
};

export function StatusBadge({ label, className }: { label: string; className?: string }) {
  const tone = TONES[MAP[label] ?? "netral"];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider",
        tone,
        className,
      )}
    >
      {label}
    </span>
  );
}
