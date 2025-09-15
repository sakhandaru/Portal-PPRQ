export default function AlumniPage() {
  const alumni = [
    { nama: "Ahmad Rifqi", pendidikan: "S1 Informatika", tahunMasuk: 2018, tahunKeluar: 2022, wa: "08123456789" },
    { nama: "Budi Santoso", pendidikan: "SMA", tahunMasuk: 2015, tahunKeluar: 2018, wa: "08129876543" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Daftar Alumni</h1>
      <div className="mt-4 border rounded overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2">Nama</th>
              <th className="p-2">Pendidikan</th>
              <th className="p-2">Tahun Masuk</th>
              <th className="p-2">Tahun Keluar</th>
              <th className="p-2">WA</th>
            </tr>
          </thead>
          <tbody>
            {alumni.map((a, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{a.nama}</td>
                <td className="p-2">{a.pendidikan}</td>
                <td className="p-2">{a.tahunMasuk}</td>
                <td className="p-2">{a.tahunKeluar}</td>
                <td className="p-2">{a.wa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
