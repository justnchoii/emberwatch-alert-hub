import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Flame, ShieldCheck, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/hooks/use-app";
import { DEMO_ACCOUNTS } from "@/lib/auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masuk — FireWatch Peringatan Kebakaran" },
      { name: "description", content: "Masuk sebagai admin atau client untuk memantau peringatan kebakaran, laporan warga, dan sensor." },
      { property: "og:title", content: "Masuk — FireWatch Peringatan Kebakaran" },
      { property: "og:description", content: "Masuk sebagai admin atau client untuk memantau peringatan kebakaran, laporan warga, dan sensor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

const EMBERS = [
  { left: "6%", size: 4, dur: "7s", delay: "0s" },
  { left: "14%", size: 6, dur: "9s", delay: "1.5s" },
  { left: "23%", size: 3, dur: "6s", delay: "3s" },
  { left: "34%", size: 5, dur: "10s", delay: "0.8s" },
  { left: "45%", size: 4, dur: "8s", delay: "2.2s" },
  { left: "56%", size: 6, dur: "11s", delay: "4s" },
  { left: "67%", size: 3, dur: "7s", delay: "1s" },
  { left: "76%", size: 5, dur: "9s", delay: "3.4s" },
  { left: "85%", size: 4, dur: "6.5s", delay: "0.4s" },
  { left: "93%", size: 6, dur: "10s", delay: "2.8s" },
];

function LoginPage() {
  const { user, ready, login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && user) void navigate({ to: "/dashboard" });
  }, [ready, user, navigate]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!login(email, password)) setError("Email atau kata sandi salah.");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="bg-embers pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {EMBERS.map((e) => (
          <span
            key={e.left}
            className="ember"
            style={{ left: e.left, width: e.size, height: e.size, animationDuration: e.dur, animationDelay: e.delay }}
          />
        ))}
      </div>

      <div className="relative grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">
        <section>
          <div className="flex items-center gap-3">
            <span className="bg-fire shadow-ember flicker flex size-12 items-center justify-center rounded-lg">
              <Flame className="size-7 text-primary-foreground" />
            </span>
            <span className="font-display text-3xl font-bold uppercase tracking-wide">
              Fire<span className="text-fire">Watch</span>
            </span>
          </div>
          <h1 className="mt-8 text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">
            Peringatan dini <span className="text-fire">kebakaran</span>
          </h1>
          <p className="mt-5 max-w-md text-base text-muted-foreground">
            Pantau titik api, laporan warga, dan sensor di wilayah Anda dalam satu layar. Setiap detik berarti.
          </p>
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-3">
            {[
              ["3", "Peringatan aktif"],
              ["8", "Sensor terpasang"],
              ["4 mnt", "Rata-rata respons"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-md border border-border bg-card/60 p-3">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-bold text-primary">{n}</dd>
                <p className="mt-0.5 text-xs text-muted-foreground">{l}</p>
              </div>
            ))}
          </dl>
        </section>

        <section className="shadow-ember rounded-xl border border-border bg-card/90 p-6 backdrop-blur-sm sm:p-8">
          <h2 className="text-3xl font-bold uppercase">Masuk</h2>
          <p className="mt-1 text-sm text-muted-foreground">Gunakan akun admin atau client Anda.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="nama@firewatch.id" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Kata sandi</Label>
              <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} />
            </div>
            {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
            <Button type="submit" className="bg-fire h-11 w-full text-base font-semibold text-primary-foreground hover:opacity-90">
              Masuk
            </Button>
          </form>

          <div className="mt-6 border-t border-border pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Akun contoh — ketuk untuk mengisi</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => { setEmail(a.email); setPassword(a.password); setError(""); }}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-md border border-border bg-background/50 p-3 text-left transition-colors hover:border-primary/60 hover:bg-accent"
                >
                  {a.role === "admin" ? <ShieldCheck className="size-5 text-primary" /> : <UserIcon className="size-5 text-primary" />}
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{a.role === "admin" ? "Admin" : "Client"}</span>
                    <span className="block truncate font-mono text-[11px] text-muted-foreground">{a.email}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
