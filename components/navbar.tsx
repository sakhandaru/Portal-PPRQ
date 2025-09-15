import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center p-4 bg-green-600 text-white">
      <h1 className="font-bold">Portal PPRQ</h1>
      <div className="flex gap-4">
        <Link href="/">Beranda</Link>
        <Link href="/alumni">Alumni</Link>
        <Link href="/login">Login</Link>
      </div>
    </nav>
  );
}
