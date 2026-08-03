"use client";

import { Search } from "lucide-react";
import { ProspectionStatusFilter } from "@/hooks/useProspections";

const FILTER_CHIPS: { value: ProspectionStatusFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "novo", label: "Novo" },
  { value: "primeiro_contato", label: "Primeiro Contato" },
  { value: "aguardando_retorno", label: "Aguardando" },
  { value: "orcamento_enviado", label: "Orçamento" },
  { value: "negociacao", label: "Negociação" },
  { value: "cliente", label: "Cliente" },
  { value: "perdido", label: "Perdido" },
];

interface ProspectionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: ProspectionStatusFilter;
  onStatusFilterChange: (value: ProspectionStatusFilter) => void;
}

export function ProspectionFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}: ProspectionFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-sm">
        <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por nome, cidade, CNPJ ou telefone"
          className="w-full rounded-xl border border-border bg-surface py-2.5 pl-9 pr-3.5 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-border-dark dark:bg-surface-dark-muted dark:text-ink-inverted"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTER_CHIPS.map((chip) => {
          const active = statusFilter === chip.value;
          return (
            <button
              key={chip.value}
              onClick={() => onStatusFilterChange(chip.value)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-accent bg-accent text-white"
                  : "border-border text-ink-muted hover:bg-surface-muted dark:border-border-dark dark:text-ink-faint dark:hover:bg-surface-dark-muted"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
