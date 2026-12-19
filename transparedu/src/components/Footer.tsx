export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/[0.06] bg-[#F5F5F7]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 py-6 text-xs text-[#6E6E73] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>
          <span className="font-medium text-[#1D1D1F]">TransparEdu</span> · Simulasi edukatif literasi anggaran &amp; SDGs 16
        </p>
        <p className="tabular-nums">
          BPK RI 2024 · KPK 2024 · UU No. 12/2012 (Pasal 63, 76, 78)
        </p>
      </div>
    </footer>
  );
}
