import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { authenticate, type User } from "@/lib/auth";
import {
  LAPORAN_AWAL,
  PERINGATAN_AWAL,
  SENSOR_AWAL,
  type Laporan,
  type Peringatan,
  type Sensor,
  type StatusLaporan,
  type StatusPeringatan,
  type Tingkat,
} from "@/lib/mock-data";

const SESSION_KEY = "firewatch-demo-user";

export type LaporanBaru = { kecamatan: string; alamat: string; keterangan: string; tingkat: Tingkat };

type AppState = {
  user: User | null;
  ready: boolean;
  login: (email: string, password: string) => User | null;
  logout: () => void;
  peringatan: Peringatan[];
  setStatusPeringatan: (id: string, status: StatusPeringatan) => void;
  laporan: Laporan[];
  tambahLaporan: (input: LaporanBaru) => void;
  setStatusLaporan: (id: string, status: StatusLaporan) => void;
  sensor: Sensor[];
  toggleSensor: (id: string) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [peringatan, setPeringatan] = useState(PERINGATAN_AWAL);
  const [laporan, setLaporan] = useState(LAPORAN_AWAL);
  const [sensor, setSensor] = useState(SENSOR_AWAL);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch {
      // sesi demo tidak terbaca: anggap belum masuk
    }
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const u = authenticate(email, password);
    if (u) {
      setUser(u);
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(u));
    }
    return u;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    window.sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const setStatusPeringatan = useCallback((id: string, status: StatusPeringatan) => {
    setPeringatan((list) => list.map((p) => (p.id === id ? { ...p, status } : p)));
  }, []);

  const setStatusLaporan = useCallback((id: string, status: StatusLaporan) => {
    setLaporan((list) => list.map((l) => (l.id === id ? { ...l, status } : l)));
  }, []);

  const tambahLaporan = useCallback(
    (input: LaporanBaru) => {
      setLaporan((list) => [
        {
          id: `LPR-${String(219 + list.length - LAPORAN_AWAL.length).padStart(4, "0")}`,
          pelapor: user?.nama ?? "Warga",
          status: "Menunggu",
          waktu: "Baru saja",
          ...input,
        },
        ...list,
      ]);
    },
    [user],
  );

  const toggleSensor = useCallback((id: string) => {
    setSensor((list) =>
      list.map((s) =>
        s.id === id ? { ...s, aktif: !s.aktif, status: s.aktif ? "Offline" : "Normal" } : s,
      ),
    );
  }, []);

  const value = useMemo<AppState>(
    () => ({
      user,
      ready,
      login,
      logout,
      peringatan,
      setStatusPeringatan,
      laporan,
      tambahLaporan,
      setStatusLaporan,
      sensor,
      toggleSensor,
    }),
    [user, ready, login, logout, peringatan, setStatusPeringatan, laporan, tambahLaporan, setStatusLaporan, sensor, toggleSensor],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp harus dipakai di dalam AppProvider");
  return ctx;
}
