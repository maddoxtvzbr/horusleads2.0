import { Company, CompanySearchFilters } from "@/types/company";

/**
 * Contrato que qualquer fonte de dados de empresas precisa seguir.
 * Hoje só existe `mockCompanyProvider`; quando a API real for integrada,
 * `apiCompanyProvider` passa a implementar exatamente essa mesma interface,
 * então nada além de services/companySearch.ts precisa mudar.
 */
export interface CompanySearchProvider {
  search(filters: CompanySearchFilters): Promise<Company[]>;
}
