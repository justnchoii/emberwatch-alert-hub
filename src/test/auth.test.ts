import { describe, expect, it } from "vitest";
import { authenticate, can } from "@/lib/auth";

describe("login contoh", () => {
  it("admin masuk sebagai admin", () => {
    expect(authenticate("admin@firewatch.id", "admin123")?.role).toBe("admin");
  });
  it("client masuk sebagai client", () => {
    expect(authenticate("client@firewatch.id", "client123")?.role).toBe("client");
  });
  it("kata sandi salah ditolak", () => {
    expect(authenticate("admin@firewatch.id", "client123")).toBeNull();
  });
});

describe("hak akses", () => {
  it("hanya admin yang mengubah status peringatan, memverifikasi laporan, dan mengelola sensor", () => {
    expect(can("admin", "ubah_status_peringatan")).toBe(true);
    expect(can("admin", "verifikasi_laporan")).toBe(true);
    expect(can("admin", "kelola_sensor")).toBe(true);
    expect(can("client", "ubah_status_peringatan")).toBe(false);
    expect(can("client", "verifikasi_laporan")).toBe(false);
    expect(can("client", "kelola_sensor")).toBe(false);
  });
  it("hanya client yang membuat laporan", () => {
    expect(can("client", "buat_laporan")).toBe(true);
    expect(can("admin", "buat_laporan")).toBe(false);
  });
});
