export type CompanyDataSource = "mock" | "api";

/**
 * Define de onde vêm os resultados de "Buscar Empresas".
 * - "mock" (padrão): usa a base simulada em data/mockCompanies.ts.
 * - "api": usa services/providers/apiCompanyProvider.ts (a ser implementado
 *   quando a API real for definida/contratada).
 *
 * Trocar isso não exige mudar nenhuma tela, hook ou componente — apenas
 * este valor de ambiente.
 */
export const COMPANY_DATA_SOURCE: CompanyDataSource =
  (process.env.NEXT_PUBLIC_COMPANY_DATA_SOURCE as CompanyDataSource) ?? "mock";
