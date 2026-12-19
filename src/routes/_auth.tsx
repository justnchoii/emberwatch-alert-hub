import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { BellRing, Cpu, FileWarning, Flame, LayoutDashboard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";

export const Route = createFileRoute("/_auth")({
  component: AuthLayout,
});

const NAV = [
  { to: "/dashboard", label: "Dasbor", icon: LayoutDashboard },
  { to: "/peringatan", label: "Peringatan", icon: BellRing },
  { to: "/laporan", label: "Laporan", icon: FileWarning },
  { to: "/sensor", label: "Sensor", icon: Cpu },
] as const;

function AuthLayout() {
  const { user, ready, logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && !user) void navigate({ to: "/" });
  }, [ready, user, navigate]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Flame className="flicker size-10 text-primary" aria-label="Memuat" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-sidebar-border bg-sidebar p-4 md:flex">
        <div className="flex items-center gap-2.5 px-2 py-3">
          <span className="bg-fire shadow-ember flex size-9 items-center justify-center rounded-md">
            <Flame className="size-5 text-primary-foreground" />
          </span>
          <span className="font-display text-2xl font-bold uppercase tracking-wide">
            Fire<span className="text-fire">Watch</span>
          </span>
        </div>
        <nav className="mt-6 flex flex-1 flex-col gap-1" aria-label="Menu utama">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
              activeProps={{ className: "bg-sidebar-accent text-foreground border-l-2 border-primary" }}
            >
              <item.icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="rounded-md border border-sidebar-border bg-background/40 p-3">
          <p className="truncate text-sm font-medium">{user.nama}</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
            {user.role === "admin" ? "Admin" : "Client"} · {user.area}
          </p>
          <Button variant="outline" size="sm" className="mt-3 w-full" onClick={logout}>
            <LogOut className="size-4" /> Keluar
          </Button>
        </div>
      </aside>

      <div className="min-w-0 pb-20 md:pb-0">
        <div className="flex items-center justify-between border-b border-border bg-sidebar px-4 py-3 md:hidden">
          <div className="flex min-w-0 items-center gap-2">
            <span className="bg-fire flex size-8 shrink-0 items-center justify-center rounded-md">
              <Flame className="size-4 text-primary-foreground" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg font-bold uppercase leading-none">FireWatch</p>
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-primary">
                {user.role === "admin" ? "Admin" : "Client"} · {user.nama}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="size-4" /> Keluar
          </Button>
        </div>
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
          <Outlet />
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-sidebar md:hidden"
        aria-label="Menu utama"
      >
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <item.icon className="size-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
