import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-[1440px] flex-col items-center justify-center px-5 py-16 text-center">
      <p className="text-xs font-medium text-[#6E6E73] tabular-nums">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#6E6E73]">
        Tautan yang kamu buka mungkin sudah dipindahkan atau tidak tersedia.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
