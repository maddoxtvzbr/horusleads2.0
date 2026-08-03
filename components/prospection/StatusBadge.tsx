import { ProspectionStatus, getStatusConfig } from "@/types/status";

/**
 * Classes escritas por extenso (não geradas dinamicamente) para o Tailwind
 * conseguir detectá-las em tempo de build.
 */
export const STATUS_BADGE_CLASSES: Record<ProspectionStatus, string> = {
  novo: "bg-status-novo/10 text-status-novo",
  primeiro_contato: "bg-status-contato/10 text-status-contato",
  aguardando_retorno: "bg-status-aguardando/10 text-status-aguardando",
  orcamento_enviado: "bg-status-orcamento/10 text-status-orcamento",
  negociacao: "bg-status-negociacao/10 text-status-negociacao",
  cliente: "bg-status-cliente/10 text-status-cliente",
  perdido: "bg-status-perdido/10 text-status-perdido",
};

export function StatusBadge({ status }: { status: ProspectionStatus }) {
  const config = getStatusConfig(status);
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_BADGE_CLASSES[status]}`}
    >
      <span aria-hidden>{config.emoji}</span>
      {config.label}
    </span>
  );
}
