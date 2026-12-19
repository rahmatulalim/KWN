export function SimulationBanner() {
  return (
    <div className="border-b border-black/[0.06] bg-[#F5F5F7] text-[#6E6E73]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-5 py-1.5 text-xs text-[#52525B] sm:px-8 lg:px-12">
        <span>Mode simulasi edukatif — data ilustratif untuk literasi anggaran kampus.</span>
        <span className="hidden tabular-nums sm:inline">KK-01 · SDGs 16</span>
      </div>
    </div>
  );
}
