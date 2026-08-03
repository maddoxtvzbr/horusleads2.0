"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import { useCompanySearch } from "@/hooks/useCompanySearch";
import { useToast } from "@/hooks/useToast";
import { useAuth } from "@/hooks/useAuth";
import { SearchFilters } from "@/components/search/SearchFilters";
import { CompanyCard } from "@/components/search/CompanyCard";
import { ToastStack } from "@/components/ui/Toast";
import { Company } from "@/types/company";
import { importCompany } from "@/services/companyImport";
import { COMPANY_DATA_SOURCE } from "@/lib/config";

export default function BuscarEmpresasPage() {
  const { filters, setFilters, results, loading, hasSearched, runSearch } = useCompanySearch();
  const { toasts, showToast } = useToast();
  const { user } = useAuth();

  const [importingCnpj, setImportingCnpj] = useState<string | null>(null);
  const [importedCnpjs, setImportedCnpjs] = useState<Set<string>>(new Set());

  async function handleImport(company: Company) {
    setImportingCnpj(company.cnpj);
    const result = await importCompany(company, user?.id ?? null);
    setImportingCnpj(null);

    if (result.success) {
      setImportedCnpjs((current) => new Set(current).add(company.cnpj));
      showToast(result.message, "success");
    } else if (result.duplicate) {
      setImportedCnpjs((current) => new Set(current).add(company.cnpj));
      showToast(result.message, "error");
    } else {
      showToast(result.message, "error");
    }
  }

  return (
    <main className="p-8">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Buscar Empresas</h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-ink-faint">
            Encontre empresas por estado, cidade, segmento ou CNAE.
          </p>
        </div>
        {COMPANY_DATA_SOURCE === "mock" && (
          <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-ink-faint dark:border-border-dark">
            Dados simulados
          </span>
        )}
      </div>

      <SearchFilters
        filters={filters}
        onChange={setFilters}
        onSearch={runSearch}
        loading={loading}
      />

      <div className="mt-6">
        {!hasSearched && !loading && (
          <p className="text-sm text-ink-muted dark:text-ink-faint">
            Use os filtros acima e clique em Buscar para encontrar empresas.
          </p>
        )}

        {hasSearched && !loading && (
          <>
            <p className="mb-3 text-sm text-ink-muted dark:text-ink-faint">
              {results.length} {results.length === 1 ? "empresa encontrada" : "empresas encontradas"}
            </p>

            {results.length === 0 ? (
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border py-16 text-center dark:border-border-dark">
                <SearchX size={22} className="text-ink-faint" />
                <p className="text-sm text-ink-muted dark:text-ink-faint">
                  Nenhuma empresa encontrada com esses filtros.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {results.map((company) => (
                  <CompanyCard
                    key={company.id}
                    company={company}
                    onImport={handleImport}
                    isImporting={importingCnpj === company.cnpj}
                    isImported={importedCnpjs.has(company.cnpj)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <ToastStack toasts={toasts} />
    </main>
  );
}
