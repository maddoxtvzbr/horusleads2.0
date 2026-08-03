export type ProspectionStatus =
  | "novo"
  | "primeiro_contato"
  | "aguardando_retorno"
  | "orcamento_enviado"
  | "negociacao"
  | "cliente"
  | "perdido";

export interface StatusConfig {
  value: ProspectionStatus;
  label: string;
  emoji: string;
  colorVar: string; // corresponde às cores em tailwind.config.ts -> colors.status
}

export const STATUS_LIST: StatusConfig[] = [
  { value: "novo", label: "Novo", emoji: "🟢", colorVar: "status-novo" },
  { value: "primeiro_contato", label: "Primeiro Contato", emoji: "📞", colorVar: "status-contato" },
  { value: "aguardando_retorno", label: "Aguardando Retorno", emoji: "⏳", colorVar: "status-aguardando" },
  { value: "orcamento_enviado", label: "Orçamento Enviado", emoji: "📄", colorVar: "status-orcamento" },
  { value: "negociacao", label: "Negociação", emoji: "🤝", colorVar: "status-negociacao" },
  { value: "cliente", label: "Cliente", emoji: "✅", colorVar: "status-cliente" },
  { value: "perdido", label: "Perdido", emoji: "❌", colorVar: "status-perdido" },
];

export function getStatusConfig(status: ProspectionStatus): StatusConfig {
  return STATUS_LIST.find((s) => s.value === status) ?? STATUS_LIST[0];
}
