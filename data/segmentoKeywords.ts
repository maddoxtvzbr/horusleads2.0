/**
 * Como os dados mock só têm CNAE (código + descrição), este mapa liga cada
 * "Segmento" amigável mostrado no filtro a palavras-chave da descrição do
 * CNAE. Quando a API real de segmentação for integrada (Etapa 10), este
 * arquivo deixa de ser necessário.
 */
export const SEGMENTO_KEYWORDS: Record<string, string[]> = {
  "Tecnologia": ["programas de computador", "software", "tecnologia"],
  "Alimentação": ["padaria", "restaurante", "confeitaria", "alimentícios", "doces"],
  "Varejo": ["comércio varejista", "comércio a varejo"],
  "Construção Civil": ["construção", "edifícios", "instalações elétricas", "serralheria"],
  "Saúde": ["médica", "odontológica", "farma", "medicamentos"],
  "Educação": ["ensino", "cursos"],
  "Serviços Financeiros": ["financeiros", "pagamento"],
  "Indústria": ["fabricação", "têxtil", "metalúrgica", "vestuário", "artefatos"],
  "Logística": ["transporte", "logística", "armazéns", "warrant"],
  "Marketing e Design": ["publicidade", "design", "comunicação visual"],
  "Turismo": ["viagens", "turismo"],
  "Agronegócio": ["agrícola", "agrícolas", "defensivos", "adubos"],
  "Jurídico": ["advocatícios", "advocacia"],
};
