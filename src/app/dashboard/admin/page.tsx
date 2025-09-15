"use client";

import { useState } from "react";

type User = {
  id: number;
  nik: string;
  nama: string;
  alamatKtp: string;
  tempatLahir: string;
  tanggalLahir: string;
  namaWali: string;
  tahunMasuk: number;
  tahunKeluar?: number;
  pendidikan: string;
  wa: string;
};

type Payment = {
  userId: number;
  bulan: string;
  status: "Lunas" | "Belum";
};

type Cashflow = {
  id: number;
  tanggal: string;
  keterangan: string;
  tipe: "Masuk" | "Keluar";
  jumlah: number;
};

export default function AdminDashboard() {
  // Mock data sementara
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      nik: "123456789",
      nama: "Ahmad Rifqi",
      alamatKtp: "Jl. Merdeka No. 10, Jakarta",
      tempatLahir: "Jakarta",
      tanggalLahir: "2002-05-15",
      namaWali: "H. Sulaiman",
      tahunMasuk: 2022,
      tahunKeluar: undefined,
      pendidikan: "SMA",
      wa: "08123456789"
    },
    {
      id: 2,
      nik: "987654321",
      nama: "Budi Santoso",
      alamatKtp: "Jl. Sudirman No. 20, Bandung",
      tempatLahir: "Bandung",
      tanggalLahir: "2003-08-21",
      namaWali: "Ibu Siti",
      tahunMasuk: 2023,
      tahunKeluar: undefined,
      pendidikan: "SMP",
      wa: "08129876543"
    }
  ]);

  const [payments] = useState<Payment[]>([
    { userId: 1, bulan: "September 2025", status: "Lunas" },
    { userId: 2, bulan: "September 2025", status: "Belum" },
  ]);

  const [cashflow, setCashflow] = useState<Cashflow[]>([
    { id: 1, tanggal: "2025-09-01", keterangan: "Iuran santri", tipe: "Masuk", jumlah: 150000 },
    { id: 2, tanggal: "2025-09-05", keterangan: "Beli beras", tipe: "Keluar", jumlah: 50000 },
  ]);

  return (
    <div className="p-6 space-y-10">
      <h1 className="text-2xl font-bold">Dashboard Admin</h1>

      {/* === Manajemen User === */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Manajemen User</h2>
        <table className="w-full border-collapse border text-sm bg-white">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2 border">NIK</th>
              <th className="p-2 border">Nama</th>
              <th className="p-2 border">Alamat</th>
              <th className="p-2 border">Tempat Lahir</th>
              <th className="p-2 border">Tanggal Lahir</th>
              <th className="p-2 border">Nama Wali</th>
              <th className="p-2 border">Tahun Masuk</th>
              <th className="p-2 border">Tahun Keluar</th>
              <th className="p-2 border">Pendidikan</th>
              <th className="p-2 border">WA</th>
              <th className="p-2 border">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="p-2 border">{u.nik}</td>
                <td className="p-2 border">{u.nama}</td>
                <td className="p-2 border">{u.alamatKtp}</td>
                <td className="p-2 border">{u.tempatLahir}</td>
                <td className="p-2 border">{u.tanggalLahir}</td>
                <td className="p-2 border">{u.namaWali}</td>
                <td className="p-2 border">{u.tahunMasuk}</td>
                <td className="p-2 border">{u.tahunKeluar || "-"}</td>
                <td className="p-2 border">{u.pendidikan}</td>
                <td className="p-2 border">{u.wa}</td>
                <td className="p-2 border space-x-2">
                  <button className="px-2 py-1 text-xs bg-blue-500 text-white rounded">Edit</button>
                  <button className="px-2 py-1 text-xs bg-red-500 text-white rounded">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded">+ Tambah User</button>
      </section>

      {/* === Pembayaran === */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Tracker Pembayaran</h2>
        <table className="w-full border-collapse border text-sm bg-white">
          <thead className="bg-green-600 text-white">
        <tr>
          <th className="p-2 border">Nama</th>
          <th className="p-2 border">Bulan Terakhir Lunas</th>
          <th className="p-2 border">Total Kekurangan</th>
          <th className="p-2 border">Nominal Kurang</th>
        </tr>
          </thead>
          <tbody>
        {users.map((user) => {
          // Filter payments for this user and sort by month (assume format "MMMM YYYY")
          const userPayments = payments
            .filter((p) => p.userId === user.id && p.status === "Lunas")
            .sort((a, b) => {
          const [ma, ya] = a.bulan.split(" ");
          const [mb, yb] = b.bulan.split(" ");
          const monthMap: Record<string, number> = {
            Januari: 1, Februari: 2, Maret: 3, April: 4, Mei: 5, Juni: 6,
            Juli: 7, Agustus: 8, September: 9, Oktober: 10, November: 11, Desember: 12
          };
          return (
            parseInt(ya) * 12 + (monthMap[ma] || 0) -
            (parseInt(yb) * 12 + (monthMap[mb] || 0))
          );
            });

          // Ambil bulan terakhir lunas
          const lastPaid = userPayments.length > 0 ? userPayments[userPayments.length - 1].bulan : "-";

          // Hitung kekurangan: dari bulan setelah lastPaid sampai bulan sekarang
          const now = new Date();
          const monthMap: Record<string, number> = {
            Januari: 0, Februari: 1, Maret: 2, April: 3, Mei: 4, Juni: 5,
            Juli: 6, Agustus: 7, September: 8, Oktober: 9, November: 10, Desember: 11
          };
          let lastPaidDate: Date | null = null;
          if (lastPaid !== "-") {
            const [bulan, tahun] = lastPaid.split(" ");
            lastPaidDate = new Date(Number(tahun), monthMap[bulan], 1);
          }
          // Kekurangan dihitung dari bulan setelah lastPaid sampai bulan sekarang
          let kekurangan = 0;
          if (lastPaidDate) {
            const nowMonth = now.getMonth();
            const nowYear = now.getFullYear();
            const lastMonth = lastPaidDate.getMonth();
            const lastYear = lastPaidDate.getFullYear();
            kekurangan = (nowYear - lastYear) * 12 + (nowMonth - lastMonth);
          } else {
            // Jika belum pernah bayar, hitung dari tahunMasuk sampai sekarang
            kekurangan =
          (now.getFullYear() - user.tahunMasuk) * 12 +
          (now.getMonth() + 1); // +1 karena mulai dari Januari
          }
          if (kekurangan < 0) kekurangan = 0;

          // Nominal per bulan (misal 150000, bisa diubah sesuai kebutuhan)
          const nominalPerBulan = 150000;
          const nominalKurang = kekurangan * nominalPerBulan;

          return (
            <tr key={user.id} className="border-t">
          <td className="p-2 border">{user.nama}</td>
          <td className="p-2 border">{lastPaid}</td>
          <td className="p-2 border font-semibold text-red-600">{kekurangan} bulan</td>
          <td className="p-2 border font-semibold text-red-600">
            Rp {nominalKurang.toLocaleString()}
          </td>
            </tr>
          );
        })}
          </tbody>
        </table>
      </section>

      {/* === Cashflow === */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Cashflow</h2>
        <table className="w-full border-collapse border text-sm bg-white">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2 border">Tanggal</th>
              <th className="p-2 border">Keterangan</th>
              <th className="p-2 border">Tipe</th>
              <th className="p-2 border">Jumlah</th>
            </tr>
          </thead>
          <tbody>
            {cashflow.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="p-2 border">{c.tanggal}</td>
                <td className="p-2 border">{c.keterangan}</td>
                <td className={`p-2 border ${c.tipe === "Masuk" ? "text-green-600" : "text-red-600"}`}>{c.tipe}</td>
                <td className="p-2 border">Rp {c.jumlah.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded">+ Tambah Transaksi</button>
      </section>
    </div>
  );
}
