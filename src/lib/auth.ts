export type Role = "admin" | "client";

export type User = {
  nama: string;
  email: string;
  role: Role;
  area: string;
};

// Akun contoh untuk mencoba aplikasi. Bukan akun sungguhan.
export const DEMO_ACCOUNTS: ReadonlyArray<User & { password: string }> = [
  {
    nama: "Andi Pratama",
    email: "admin@firewatch.id",
    password: "admin123",
    role: "admin",
    area: "Pusat Komando",
  },
  {
    nama: "Nur Aisyah",
    email: "client@firewatch.id",
    password: "client123",
    role: "client",
    area: "Panakkukang",
  },
];

export function authenticate(email: string, password: string): User | null {
  const found = DEMO_ACCOUNTS.find(
    (a) => a.email === email.trim().toLowerCase() && a.password === password,
  );
  if (!found) return null;
  return { nama: found.nama, email: found.email, role: found.role, area: found.area };
}

export type Action = "ubah_status_peringatan" | "verifikasi_laporan" | "kelola_sensor" | "buat_laporan";

const PERMISSIONS: Record<Role, ReadonlyArray<Action>> = {
  admin: ["ubah_status_peringatan", "verifikasi_laporan", "kelola_sensor"],
  client: ["buat_laporan"],
};

export function can(role: Role, action: Action): boolean {
  return PERMISSIONS[role].includes(action);
}
