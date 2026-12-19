"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-[1440px] flex-col items-center justify-center px-5 py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
        Terjadi kendala saat memuat halaman
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#6E6E73]">
        Muat ulang halaman ini atau kembali ke beranda untuk melanjutkan simulasi.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
        >
          Coba lagi
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.03]"
        >
          Ke Beranda
        </Link>
      </div>
    </div>
  );
}
