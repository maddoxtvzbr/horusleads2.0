import { Company, CompanySearchFilters } from "@/types/company";
import { CompanySearchProvider } from "@/services/providers/types";
import { MOCK_COMPANIES } from "@/data/mockCompanies";
import { SEGMENTO_KEYWORDS } from "@/data/segmentoKeywords";
import { onlyDigits } from "@/utils/format";

/**
 * Provider mock: filtra a base simulada em memória e finge uma latência de
 * rede. É a única fonte de dados usada até a Etapa 10; a partir daqui,
 * convive lado a lado com `apiCompanyProvider` (ainda não implementado).
 */
export const mockCompanyProvider: CompanySearchProvider = {
  async search(filters: CompanySearchFilters): Promise<Company[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const cidadeBusca = filters.cidade.trim().toLowerCase();
    const cnaeBusca = onlyDigits(filters.cnae);
    const keywords = SEGMENTO_KEYWORDS[filters.segmento] ?? [];

    const resultado = MOCK_COMPANIES.filter((company) => {
      if (filters.estado && company.estado !== filters.estado) return false;

      if (cidadeBusca && !company.cidade.toLowerCase().includes(cidadeBusca)) {
        return false;
      }

      if (filters.segmento) {
        const descricao = company.cnaeDescricao.toLowerCase();
        const matches = keywords.some((keyword) => descricao.includes(keyword));
        if (!matches) return false;
      }

      if (cnaeBusca && !onlyDigits(company.cnaePrincipal).includes(cnaeBusca)) {
        return false;
      }

      return true;
    });

    return resultado.slice(0, filters.quantidadeMaxima);
  },
};
