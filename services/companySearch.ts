import { Company, CompanySearchFilters } from "@/types/company";
import { COMPANY_DATA_SOURCE } from "@/lib/config";
import { mockCompanyProvider } from "@/services/providers/mockCompanyProvider";
import { apiCompanyProvider } from "@/services/providers/apiCompanyProvider";
import { CompanySearchProvider } from "@/services/providers/types";

/**
 * Ponto único de entrada para a busca de empresas. Escolhe o provider
 * (mock ou API real) com base em COMPANY_DATA_SOURCE — nenhum outro
 * arquivo do sistema precisa saber qual dos dois está em uso.
 */
function getProvider(): CompanySearchProvider {
  return COMPANY_DATA_SOURCE === "api" ? apiCompanyProvider : mockCompanyProvider;
}

export async function searchCompanies(
  filters: CompanySearchFilters
): Promise<Company[]> {
  return getProvider().search(filters);
}
