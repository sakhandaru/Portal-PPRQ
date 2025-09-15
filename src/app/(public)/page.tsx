
import Link from "next/link";
import { Navbar } from "../../../components/navbar";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <section className="text-center py-20">
        <h1 className="text-4xl font-bold">Selamat Datang di Pondok Pesantren PPRQ</h1>
        <p className="mt-4 text-lg text-gray-600">
          Informasi seputar pesantren, santri, alumni, dan administrasi.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/login" className="px-4 py-2 bg-green-600 text-white rounded">
            Login
          </Link>
          <Link href="/alumni" className="px-4 py-2 border border-green-600 text-green-600 rounded">
            Lihat Alumni..
          </Link>
        </div>
      </section>
    </>
  );
}
