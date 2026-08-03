"use client";

import { Search, Loader2 } from "lucide-react";
import { CompanySearchFilters } from "@/types/company";
import { ESTADOS, SEGMENTOS, QUANTIDADES_MAXIMAS } from "@/data/filterOptions";

interface SearchFiltersProps {
  filters: CompanySearchFilters;
  onChange: (filters: CompanySearchFilters) => void;
  onSearch: () => void;
  loading: boolean;
}

const fieldClass =
  "rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-border-dark dark:bg-surface-dark-muted dark:text-ink-inverted";

const labelClass = "text-sm font-medium text-ink dark:text-ink-inverted";

export function SearchFilters({ filters, onChange, onSearch, loading }: SearchFiltersProps) {
  function update<K extends keyof CompanySearchFilters>(key: K, value: CompanySearchFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-card dark:border-border-dark dark:bg-surface-dark-subtle">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="estado" className={labelClass}>Estado</label>
          <select
            id="estado"
            value={filters.estado}
            onChange={(e) => update("estado", e.target.value)}
            className={fieldClass}
          >
            <option value="">Todos</option>
            {ESTADOS.map((uf) => (
              <option key={uf} value={uf}>{uf}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="cidade" className={labelClass}>Cidade</label>
          <input
            id="cidade"
            type="text"
            placeholder="Pesquisar cidade"
            value={filters.cidade}
            onChange={(e) => update("cidade", e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="segmento" className={labelClass}>Segmento</label>
          <select
            id="segmento"
            value={filters.segmento}
            onChange={(e) => update("segmento", e.target.value)}
            className={fieldClass}
          >
            <option value="">Todos</option>
            {SEGMENTOS.map((segmento) => (
              <option key={segmento} value={segmento}>{segmento}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="cnae" className={labelClass}>CNAE</label>
          <input
            id="cnae"
            type="text"
            placeholder="Ex: 6201-5/01"
            value={filters.cnae}
            onChange={(e) => update("cnae", e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quantidade" className={labelClass}>Quantidade máxima</label>
          <select
            id="quantidade"
            value={filters.quantidadeMaxima}
            onChange={(e) => update("quantidadeMaxima", Number(e.target.value))}
            className={fieldClass}
          >
            {QUANTIDADES_MAXIMAS.map((qtd) => (
              <option key={qtd} value={qtd}>{qtd}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onSearch}
        disabled={loading}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
        {loading ? "Buscando..." : "Buscar"}
      </button>
    </div>
  );
}
