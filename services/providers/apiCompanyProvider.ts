import { Company, CompanySearchFilters } from "@/types/company";
import { CompanySearchProvider } from "@/services/providers/types";

/**
 * Provider real de busca de empresas — a implementar quando a API for
 * definida/contratada (ex: Receita Federal, ReceitaWS, CNPJ.ws, Serpro etc.).
 *
 * Passo a passo esperado ao implementar:
 * 1. Montar os parâmetros da requisição a partir de `filters` (estado,
 *    cidade, segmento, cnae, quantidadeMaxima).
 * 2. Chamar a API real via fetch, usando a URL/chave vindas de variáveis de
 *    ambiente (nunca hardcoded no código).
 * 3. Mapear a resposta para o tipo `Company` (os mesmos campos já usados
 *    pelo mock: cnpj, nomeFantasia, razaoSocial, cidade, estado, telefone,
 *    whatsapp, email, site, cnaePrincipal, cnaeDescricao).
 * 4. Tratar erros de rede ou limite de requisições de forma que a tela
 *    de busca continue funcionando (ex: retornar [] e deixar a UI mostrar
 *    "nenhuma empresa encontrada", ou lançar um erro tratado por quem chama).
 *
 * Nenhuma tela, hook ou componente precisa mudar quando isso for
 * implementado — basta trocar NEXT_PUBLIC_COMPANY_DATA_SOURCE para "api"
 * no .env.local.
 */
export const apiCompanyProvider: CompanySearchProvider = {
  async search(_filters: CompanySearchFilters): Promise<Company[]> {
    throw new Error(
      "apiCompanyProvider ainda não foi implementado. Use NEXT_PUBLIC_COMPANY_DATA_SOURCE=mock até integrar uma API real."
    );
  },
};
