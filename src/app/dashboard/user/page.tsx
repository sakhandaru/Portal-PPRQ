export default function UserDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Dashboard User</h1>
      <p className="mt-2">Biodata & Status Pembayaran Anda.</p>

      <div className="mt-6 space-y-4">
        <div className="p-4 border rounded bg-white">
          <h2 className="font-semibold">Biodata</h2>
          <ul className="text-sm mt-2 text-gray-600">
            <li>NIK: 123456789</li>
            <li>Nama: Ahmad Rifqi</li>
            <li>Alamat: Semarang</li>
            <li>WA: 08123456789</li>
          </ul>
        </div>

        <div className="p-4 border rounded bg-white">
          <h2 className="font-semibold">Pembayaran</h2>
          <p className="mt-2 text-sm text-gray-600">Status: Lunas sampai bulan September 2025</p>
        </div>
      </div>
    </div>
  );
}
