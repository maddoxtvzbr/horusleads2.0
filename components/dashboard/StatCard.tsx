import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  accentClassName: string; // ex: "bg-status-novo/10 text-status-novo"
  loading: boolean;
}

export function StatCard({ label, value, icon: Icon, accentClassName, loading }: StatCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card dark:border-border-dark dark:bg-surface-dark-subtle">
      <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${accentClassName}`}>
        <Icon size={17} strokeWidth={2} />
      </div>
      <div>
        {loading ? (
          <div className="h-7 w-12 animate-pulse rounded-md bg-surface-muted dark:bg-surface-dark-muted" />
        ) : (
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
        )}
        <p className="mt-0.5 text-sm text-ink-muted dark:text-ink-faint">{label}</p>
      </div>
    </div>
  );
}
