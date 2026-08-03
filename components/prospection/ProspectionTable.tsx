import { History } from "lucide-react";
import { Prospection } from "@/types/prospection";
import { ProspectionStatus } from "@/types/status";
import { formatPhone, formatDateTime } from "@/utils/format";
import { StatusSelect } from "@/components/prospection/StatusSelect";

interface ProspectionTableProps {
  prospections: Prospection[];
  onStatusChange: (prospectionId: string, status: ProspectionStatus) => void;
  onOpenDetail: (prospectionId: string) => void;
}

const th = "px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-ink-faint";
const td = "px-4 py-3 text-sm align-top";

export function ProspectionTable({ prospections, onStatusChange, onOpenDetail }: ProspectionTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border shadow-card dark:border-border-dark">
      <table className="w-full min-w-[860px] border-collapse">
        <thead className="border-b border-border bg-surface-subtle dark:border-border-dark dark:bg-surface-dark-subtle">
          <tr>
            <th className={th}>Nome</th>
            <th className={th}>Cidade</th>
            <th className={th}>Telefone</th>
            <th className={th}>Email</th>
            <th className={th}>Responsável</th>
            <th className={th}>Última atualização</th>
            <th className={th}>Status</th>
            <th className={th}>Observações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border dark:divide-border-dark">
          {prospections.map((p) => (
            <tr
              key={p.id}
              className="bg-surface transition hover:bg-surface-subtle dark:bg-surface-dark-subtle dark:hover:bg-surface-dark-muted"
            >
              <td className={`${td} font-medium`}>{p.nomeFantasia}</td>
              <td className={`${td} text-ink-muted dark:text-ink-faint`}>
                {p.cidade} - {p.estado}
              </td>
              <td className={`${td} text-ink-muted dark:text-ink-faint`}>
                {p.telefone ? formatPhone(p.telefone) : "—"}
              </td>
              <td className={`${td} text-ink-muted dark:text-ink-faint`}>
                {p.email ?? "—"}
              </td>
              <td className={`${td} text-ink-muted dark:text-ink-faint`}>
                {p.responsavel ?? "—"}
              </td>
              <td className={`${td} text-ink-muted dark:text-ink-faint`}>
                {formatDateTime(p.atualizadoEm)}
              </td>
              <td className={td}>
                <StatusSelect
                  status={p.status}
                  onChange={(status) => onStatusChange(p.id, status)}
                />
              </td>
              <td className={td}>
                <button
                  onClick={() => onOpenDetail(p.id)}
                  className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-ink-muted transition hover:bg-surface-muted hover:text-ink dark:text-ink-faint dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverted"
                >
                  <History size={13} />
                  Ver histórico
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
