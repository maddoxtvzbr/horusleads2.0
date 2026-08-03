import { CheckCircle2, Info, AlertCircle } from "lucide-react";

export type ToastVariant = "info" | "success" | "error";

export interface ToastData {
  id: number;
  message: string;
  variant: ToastVariant;
}

const VARIANT_STYLES: Record<ToastVariant, string> = {
  info: "border-border bg-surface text-ink dark:border-border-dark dark:bg-surface-dark-subtle dark:text-ink-inverted",
  success: "border-status-cliente/30 bg-status-cliente/10 text-status-cliente",
  error: "border-status-perdido/30 bg-status-perdido/10 text-status-perdido",
};

const VARIANT_ICON: Record<ToastVariant, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  error: AlertCircle,
};

export function ToastStack({ toasts }: { toasts: ToastData[] }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = VARIANT_ICON[toast.variant];
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex max-w-sm items-start gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-card-hover ${VARIANT_STYLES[toast.variant]}`}
          >
            <Icon size={16} className="mt-0.5 shrink-0" />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
