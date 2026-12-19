// Data contoh (mockup). Semua nama, lokasi, dan angka dibuat untuk demo.
export type Tingkat = "Kritis" | "Tinggi" | "Sedang" | "Rendah";
export type StatusPeringatan = "Aktif" | "Ditangani" | "Padam";

export const TINGKAT: ReadonlyArray<Tingkat> = ["Kritis", "Tinggi", "Sedang", "Rendah"];
export const KECAMATAN: ReadonlyArray<string> = [
  "Panakkukang",
  "Tamalanrea",
  "Rappocini",
  "Mariso",
  "Biringkanaya",
  "Manggala",
  "Tallo",
  "Ujung Pandang",
];

export type Peringatan = {
  id: string;
  judul: string;
  lokasi: string;
  kecamatan: string;
  tingkat: Tingkat;
  status: StatusPeringatan;
  waktu: string;
  sumber: string;
  unit: number;
};

export const PERINGATAN_AWAL: Peringatan[] = [
  { id: "PRG-1042", judul: "Kebakaran gudang tekstil", lokasi: "Jl. Urip Sumoharjo No. 88", kecamatan: "Panakkukang", tingkat: "Kritis", status: "Aktif", waktu: "19 Des 2026, 11.48", sumber: "Sensor asap S-014", unit: 6 },
  { id: "PRG-1041", judul: "Api di permukiman padat", lokasi: "Lr. 7, Jl. Tinumbu", kecamatan: "Tallo", tingkat: "Kritis", status: "Ditangani", waktu: "19 Des 2026, 10.20", sumber: "Laporan warga", unit: 5 },
  { id: "PRG-1040", judul: "Korsleting listrik ruko", lokasi: "Jl. Pengayoman Blok F", kecamatan: "Panakkukang", tingkat: "Tinggi", status: "Aktif", waktu: "19 Des 2026, 09.57", sumber: "Sensor suhu S-021", unit: 3 },
  { id: "PRG-1039", judul: "Kebakaran lahan kosong", lokasi: "Jl. Perintis Kemerdekaan Km 12", kecamatan: "Tamalanrea", tingkat: "Sedang", status: "Ditangani", waktu: "19 Des 2026, 08.31", sumber: "Laporan warga", unit: 2 },
  { id: "PRG-1038", judul: "Kebocoran gas dapur restoran", lokasi: "Jl. Somba Opu No. 15", kecamatan: "Ujung Pandang", tingkat: "Tinggi", status: "Aktif", waktu: "19 Des 2026, 07.44", sumber: "Sensor gas S-007", unit: 2 },
  { id: "PRG-1037", judul: "Asap dari tempat sampah", lokasi: "Jl. Hertasning Baru", kecamatan: "Rappocini", tingkat: "Rendah", status: "Padam", waktu: "18 Des 2026, 21.12", sumber: "Laporan warga", unit: 1 },
  { id: "PRG-1036", judul: "Kebakaran bengkel motor", lokasi: "Jl. Antang Raya No. 41", kecamatan: "Manggala", tingkat: "Sedang", status: "Padam", waktu: "18 Des 2026, 16.05", sumber: "Sensor asap S-032", unit: 3 },
  { id: "PRG-1035", judul: "Api di kapal nelayan", lokasi: "Dermaga Rajawali", kecamatan: "Mariso", tingkat: "Tinggi", status: "Padam", waktu: "18 Des 2026, 05.38", sumber: "Laporan warga", unit: 4 },
  { id: "PRG-1034", judul: "Suhu panel listrik naik", lokasi: "Kawasan Industri Blok C", kecamatan: "Biringkanaya", tingkat: "Rendah", status: "Padam", waktu: "17 Des 2026, 14.22", sumber: "Sensor suhu S-040", unit: 1 },
];

export type StatusLaporan = "Menunggu" | "Terverifikasi" | "Ditolak";

export type Laporan = {
  id: string;
  pelapor: string;
  kecamatan: string;
  alamat: string;
  keterangan: string;
  tingkat: Tingkat;
  status: StatusLaporan;
  waktu: string;
};

export const LAPORAN_AWAL: Laporan[] = [
  { id: "LPR-0218", pelapor: "Nur Aisyah", kecamatan: "Panakkukang", alamat: "Jl. Boulevard No. 12", keterangan: "Asap tebal keluar dari lantai dua ruko, tercium bau kabel terbakar.", tingkat: "Tinggi", status: "Menunggu", waktu: "19 Des 2026, 11.30" },
  { id: "LPR-0217", pelapor: "Rahmat Hidayat", kecamatan: "Tallo", alamat: "Lr. 7, Jl. Tinumbu", keterangan: "Api merambat ke tiga rumah kayu, warga mengungsi.", tingkat: "Kritis", status: "Terverifikasi", waktu: "19 Des 2026, 10.14" },
  { id: "LPR-0216", pelapor: "Siti Marlina", kecamatan: "Tamalanrea", alamat: "Jl. Perintis Kemerdekaan Km 12", keterangan: "Lahan ilalang terbakar dekat pagar kampus.", tingkat: "Sedang", status: "Terverifikasi", waktu: "19 Des 2026, 08.25" },
  { id: "LPR-0215", pelapor: "Nur Aisyah", kecamatan: "Panakkukang", alamat: "Jl. Toddopuli Raya", keterangan: "Percikan api dari tiang listrik saat hujan.", tingkat: "Sedang", status: "Menunggu", waktu: "19 Des 2026, 06.50" },
  { id: "LPR-0214", pelapor: "Dedi Kurniawan", kecamatan: "Rappocini", alamat: "Jl. Hertasning Baru", keterangan: "Tempat sampah terbakar di depan minimarket.", tingkat: "Rendah", status: "Terverifikasi", waktu: "18 Des 2026, 21.05" },
  { id: "LPR-0213", pelapor: "Fitriani", kecamatan: "Mariso", alamat: "Jl. Rajawali", keterangan: "Melihat asap, ternyata pembakaran sampah terkendali.", tingkat: "Rendah", status: "Ditolak", waktu: "18 Des 2026, 17.40" },
];

export type StatusSensor = "Normal" | "Waspada" | "Bahaya" | "Offline";

export type Sensor = {
  id: string;
  nama: string;
  kecamatan: string;
  tipe: "Asap" | "Suhu" | "Gas";
  suhu: number;
  asap: number;
  baterai: number;
  status: StatusSensor;
  aktif: boolean;
};

export const SENSOR_AWAL: Sensor[] = [
  { id: "S-014", nama: "Gudang Tekstil Urip", kecamatan: "Panakkukang", tipe: "Asap", suhu: 78, asap: 412, baterai: 64, status: "Bahaya", aktif: true },
  { id: "S-021", nama: "Ruko Pengayoman F", kecamatan: "Panakkukang", tipe: "Suhu", suhu: 61, asap: 180, baterai: 82, status: "Waspada", aktif: true },
  { id: "S-007", nama: "Restoran Somba Opu", kecamatan: "Ujung Pandang", tipe: "Gas", suhu: 39, asap: 95, baterai: 47, status: "Waspada", aktif: true },
  { id: "S-032", nama: "Bengkel Antang Raya", kecamatan: "Manggala", tipe: "Asap", suhu: 33, asap: 22, baterai: 91, status: "Normal", aktif: true },
  { id: "S-040", nama: "Panel Industri Blok C", kecamatan: "Biringkanaya", tipe: "Suhu", suhu: 36, asap: 14, baterai: 73, status: "Normal", aktif: true },
  { id: "S-011", nama: "Pasar Toddopuli", kecamatan: "Panakkukang", tipe: "Asap", suhu: 31, asap: 18, baterai: 88, status: "Normal", aktif: true },
  { id: "S-026", nama: "Asrama Kampus Tamalanrea", kecamatan: "Tamalanrea", tipe: "Asap", suhu: 30, asap: 12, baterai: 12, status: "Offline", aktif: false },
  { id: "S-019", nama: "SPBU Hertasning", kecamatan: "Rappocini", tipe: "Gas", suhu: 32, asap: 20, baterai: 58, status: "Normal", aktif: true },
];

export const KEJADIAN_MINGGUAN: ReadonlyArray<{ hari: string; jumlah: number }> = [
  { hari: "Min", jumlah: 3 },
  { hari: "Sen", jumlah: 5 },
  { hari: "Sel", jumlah: 2 },
  { hari: "Rab", jumlah: 6 },
  { hari: "Kam", jumlah: 4 },
  { hari: "Jum", jumlah: 7 },
  { hari: "Sab", jumlah: 5 },
];
