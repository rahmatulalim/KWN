import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import type { TransparencyStatus } from "@/types/budget";

interface StatusBadgeProps {
  status: TransparencyStatus;
  size?: "sm" | "md";
}

const STATUS_STYLES: Record<
  TransparencyStatus,
  {
    bg: string;
    text: string;
    border: string;
    icon: typeof CheckCircle2;
  }
> = {
  Terverifikasi: {
    bg: "bg-emerald-50",
    text: "text-[#059669]",
    border: "border-emerald-200",
    icon: CheckCircle2,
  },
  "Menunggu Laporan": {
    bg: "bg-amber-50",
    text: "text-[#D97706]",
    border: "border-amber-200",
    icon: Clock,
  },
  "Perlu Klarifikasi": {
    bg: "bg-red-50",
    text: "text-[#DC2626]",
    border: "border-red-200",
    icon: AlertTriangle,
  },
};

export function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const style = STATUS_STYLES[status];
  const Icon = style.icon;
  const paddingClass =
    size === "md" ? "px-3 py-1 text-xs" : "px-2.5 py-0.5 text-[11px]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${style.bg} ${style.text} ${style.border} ${paddingClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
