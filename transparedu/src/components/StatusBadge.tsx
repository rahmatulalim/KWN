import type { TransparencyStatus } from "@/types/budget";

interface StatusBadgeProps {
  status: TransparencyStatus;
  size?: "sm" | "md";
}

const STATUS_STYLES: Record<
  TransparencyStatus,
  {
    dot: string;
    text: string;
  }
> = {
  Terverifikasi: {
    dot: "bg-emerald-600",
    text: "text-emerald-700",
  },
  "Menunggu Laporan": {
    dot: "bg-amber-500",
    text: "text-amber-700",
  },
  "Perlu Klarifikasi": {
    dot: "bg-red-600",
    text: "text-red-700",
  },
};

export function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const style = STATUS_STYLES[status];
  const textSize = size === "md" ? "text-xs" : "text-[11px]";

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium ${style.text} ${textSize}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
