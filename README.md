# Horus Leads

Buscador inteligente de empresas com uma área simples de prospecção.
Next.js + React + TypeScript + Tailwind CSS + Supabase + PWA.

## Etapa 1 — Estrutura do projeto ✅

O que foi criado nesta etapa:

- Projeto Next.js 14 (App Router) com TypeScript.
- Tailwind CSS configurado com uma paleta neutra (branco/preto + um único
  acento azul), incluindo cores dedicadas para cada status de prospecção.
- Dark mode via classe (`darkMode: "class"`).
- Organização em `components/`, `hooks/`, `services/`, `types/`, `utils/`, `lib/`.
- Tipos base do domínio: `Company`, `Prospection`, `Note`, `ProspectionStatus`, `AppUser`.
- Cliente Supabase (`lib/supabase.ts`), pronto para receber as variáveis de ambiente.
- Utilitários de formatação (`utils/format.ts`): CNPJ, telefone, datas em pt-BR.
- PWA: `manifest.json`, ícones, service worker mínimo e registro automático.
- Schema SQL inicial (`supabase/schema.sql`) com as 4 tabelas: `users`,
  `companies`, `prospections`, `notes` — já com `cnpj` único em `companies`
  para impedir duplicidade.

Nada de tela de login, dashboard ou busca ainda — isso é o esqueleto sobre o
qual as próximas etapas serão construídas sem retrabalho.

## Como rodar localmente

Este projeto foi montado como arquivos-fonte prontos; instale as dependências
na sua máquina (o ambiente onde ele foi gerado não tem acesso à internet para
rodar `npm install`):

```bash
npm install
cp .env.local.example .env.local
# preencha NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

Depois abra `http://localhost:3000`.

## Banco de dados (Supabase)

1. Crie um projeto em https://supabase.com.
2. Abra o SQL Editor e execute o conteúdo de `supabase/schema.sql`.
3. Copie a URL e a chave anônima do projeto para `.env.local`.

## Estrutura de pastas

```
app/            rotas e páginas (App Router)
components/     componentes de UI reutilizáveis
hooks/          hooks React customizados
services/       funções de acesso a dados (Supabase, futuramente APIs externas)
types/          tipos TypeScript do domínio
utils/          funções utilitárias puras
lib/            configuração de bibliotecas (ex: cliente Supabase)
supabase/       scripts SQL do banco
public/         assets estáticos e arquivos do PWA
```

## Etapa 2 — Login ✅

O que foi criado nesta etapa:

- `app/login/page.tsx` + `components/auth/LoginForm.tsx`: tela de login com
  campos Email/Senha, alternância de mostrar/ocultar senha, estado de
  carregamento e mensagens de erro claras (ex: "Email ou senha incorretos.").
- `services/auth.ts`: isola toda a chamada ao Supabase Auth
  (`signInWithPassword`, `signOut`, `getCurrentUser`).
- `hooks/useAuth.ts`: hook central que expõe o usuário logado e mantém a
  sessão sincronizada (usado pela página raiz e, futuramente, por qualquer
  tela protegida).
- `components/Logo.tsx`: logomark simples e reutilizável.
- `app/page.tsx`: a raiz agora decide automaticamente para onde mandar o
  usuário — `/login` se não estiver autenticado, `/dashboard` se já estiver.
- `app/dashboard/page.tsx`: placeholder temporário só para o fluxo de login
  ter um destino real; será substituído por completo na Etapa 3.

Para testar o login de verdade, crie um usuário em **Supabase → Authentication
→ Users** (ou habilite o cadastro por email) usando o mesmo projeto do
`.env.local`.

## Etapa 3 — Dashboard ✅

O que foi criado nesta etapa:

- **Grupo de rotas protegidas** `app/(app)/`: todas as telas autenticadas
  (Dashboard e, nas próximas etapas, Buscar Empresas / Minha Prospecção /
  Configurações) vivem aqui e compartilham o mesmo layout. As URLs não mudam
  (`/dashboard` continua `/dashboard`) — só a organização interna.
- **`components/layout/AppShell.tsx`**: protege a rota (redireciona para
  `/login` se não houver usuário logado) e monta o layout com o menu lateral.
- **`components/layout/Sidebar.tsx`**: o menu principal (Tela 2) com Dashboard,
  Buscar Empresas, Minha Prospecção e Configurações, item ativo destacado,
  email do usuário e botão de sair.
- **`services/dashboard.ts`** + **`hooks/useDashboardStats.ts`**: calculam os
  números reais a partir da tabela `prospections` no Supabase.
- **Dashboard real** (`app/(app)/dashboard/page.tsx`) mostrando exatamente os
  5 números pedidos: Empresas Importadas, Novos Leads, Clientes, Negociações
  e Perdidos — com skeleton de carregamento nos cards.

Como ainda não existem as telas de Buscar Empresas e Minha Prospecção, os
links do menu para elas já estão prontos mas apontam para rotas que serão
criadas nas próximas etapas (por enquanto dão 404 se clicadas — normal nesta
fase).

## Etapa 4 — Buscar Empresas ✅

O que foi criado nesta etapa:

- **`data/mockCompanies.ts`**: 30 empresas simuladas, espalhadas por 10
  estados e diversos segmentos/CNAEs, para os filtros terem o que encontrar.
  Nova pasta `data/` (além das já previstas) para guardar dados mock e
  opções fixas — separado de `services/` (lógica) e `utils/` (funções puras).
- **`data/filterOptions.ts`** e **`data/segmentoKeywords.ts`**: opções dos
  filtros (estados, segmentos, quantidades) e o mapeamento usado para ligar
  "Segmento" à descrição do CNAE nos dados mock.
- **`services/companySearch.ts`**: `searchCompanies(filtros)` — filtra a base
  mock por Estado, Cidade, Segmento e CNAE, respeitando a quantidade máxima.
  A assinatura já está pronta para, na Etapa 10, virar uma chamada a uma API
  real sem exigir mudanças em quem a usa.
- **`hooks/useCompanySearch.ts`**: gerencia o estado dos filtros, loading e
  resultados.
- **`components/search/SearchFilters.tsx`** + **`app/(app)/buscar-empresas/page.tsx`**:
  a tela Buscar Empresas, com todos os filtros do briefing (Estado, Cidade,
  Segmento, CNAE, Quantidade máxima) e o botão **Buscar**.

Nesta etapa os resultados aparecem em uma lista simples (nome, cidade/estado,
CNPJ, telefone) só para confirmar que a busca funciona de ponta a ponta —
os **cards completos de empresa** (com WhatsApp, email, site, CNAE e o botão
Importar) entram na próxima etapa.

## Etapa 5 — Cards de Empresas ✅

O que foi criado nesta etapa:

- **`components/search/CompanyCard.tsx`**: substitui a lista simples da
  Etapa 4. Mostra Nome Fantasia, Razão Social, CNPJ, Cidade/Estado, Telefone,
  WhatsApp (link direto para `wa.me`), Email (`mailto:`), Site e CNAE
  Principal com descrição — e o botão **Importar para Minha Prospecção**.
- **`components/ui/Toast.tsx`** + **`hooks/useToast.ts`**: sistema de
  notificação temporária no canto da tela. Criado agora porque a Etapa 6 vai
  precisar dele para mensagens como "empresa já cadastrada" — construir esse
  mecanismo aqui evita retrabalho.
- **`app/(app)/buscar-empresas/page.tsx`**: os resultados agora aparecem em
  grade de cards (1 coluna no mobile, até 3 no desktop).

O clique em "Importar para Minha Prospecção" já existe e dispara um aviso
confirmando qual empresa seria importada — mas ainda **não salva nada** no
banco. Isso é propositalmente o escopo da próxima etapa.

## Etapa 6 — Importação real ✅

O que foi criado nesta etapa:

- **`services/companyImport.ts`** — `importCompany(company, userId)`:
  1. Verifica se já existe uma empresa com o mesmo CNPJ em `companies`.
  2. Se existir, **não importa de novo** e retorna a mensagem exata do
     briefing: *"Esta empresa já está cadastrada na sua prospecção."*
  3. Se não existir, salva a empresa e cria o registro em `prospections` com
     status inicial **Novo**.
  4. Também trata o caso raro de corrida (duas importações no mesmo
     instante) usando o índice único de CNPJ do banco como última garantia
     contra duplicidade.
- **`components/search/CompanyCard.tsx`**: o botão agora tem 3 estados —
  "Importar para Minha Prospecção", "Importando..." (com spinner) e
  "Já importada" (desabilitado, com ✓) — sem precisar recarregar a busca.
- **`app/(app)/buscar-empresas/page.tsx`**: conectado ao serviço real de
  importação, usando o usuário logado (`useAuth`) como responsável pela
  prospecção, com feedback via toast de sucesso ou erro/duplicidade.

CNPJ segue sendo o identificador único, exatamente como pedido — nunca é
possível ter duas empresas com o mesmo CNPJ em `companies`.

## Etapa 7 — Minha Prospecção ✅

O que foi criado nesta etapa:

- **`services/prospection.ts`**: `getProspections()` — busca as prospecções
  no Supabase já unidas com os dados da empresa (`companies`), da mais
  recente para a mais antiga.
- **`hooks/useProspections.ts`**: carrega os dados e aplica, no cliente,
  a pesquisa (Nome, Cidade, CNPJ, Telefone) e o filtro por status.
- **`components/prospection/ProspectionFilters.tsx`**: barra de pesquisa +
  chips de filtro (Todos, Novo, Primeiro Contato, Aguardando, Orçamento,
  Negociação, Cliente, Perdido) — exatamente os filtros do briefing.
- **`components/prospection/StatusBadge.tsx`**: selo colorido do status
  (emoji + nome). Por enquanto é só leitura — trocar o status rapidamente é
  o escopo da Etapa 8.
- **`components/prospection/ProspectionTable.tsx`** + `app/(app)/prospeccao/page.tsx`:
  tabela com Nome, Cidade, Telefone, Email, Responsável, Última atualização
  e Status, com estado de carregamento (skeleton) e vazio (nenhuma empresa
  importada ainda / nenhum resultado para os filtros).

Já dá pra importar empresas em Buscar Empresas (Etapa 6) e vê-las aqui em
Minha Prospecção — o ciclo principal do sistema já fecha de ponta a ponta.

## Etapa 8 — Alteração rápida de status ✅

O que foi criado nesta etapa:

- **`components/prospection/StatusSelect.tsx`**: o badge de status em
  Minha Prospecção agora é clicável — abre um menu compacto com os 7 status
  (🟢 Novo até ❌ Perdido) e troca na hora, direto na lista, sem abrir outra
  tela.
- **`services/prospection.ts`**: `updateProspectionStatus()` — salva o novo
  status e atualiza `atualizado_em` no Supabase.
- **`hooks/useProspections.ts`**: `changeStatus()` aplica a mudança
  **otimisticamente** (a lista atualiza na hora) e reverte automaticamente
  se o servidor recusar, mostrando um erro por toast.

O `StatusBadge` somente-leitura da Etapa 7 continua no projeto (não foi
removido) — pode ser reaproveitado em telas futuras que só precisem exibir o
status sem permitir edição.

## Etapa 9 — Histórico de observações ✅

O que foi criado nesta etapa:

- **`services/notes.ts`**: `getNotes()` e `addNote()` — leem e gravam o
  histórico na tabela `notes`, sempre com Data/Hora (`criado_em`), Usuário e
  Texto, exatamente como pedido.
- **`hooks/useNotes.ts`**: carrega o histórico de uma prospecção e adiciona
  novas observações com atualização otimista da lista.
- **`components/prospection/ProspectionDrawer.tsx`**: painel lateral que
  abre ao clicar em "Ver histórico" — mostra os dados da empresa, o status
  (já editável, reaproveitando o `StatusSelect` da Etapa 8), a lista de
  observações (mais recente primeiro, com usuário e data/hora) e um campo
  para adicionar uma nova observação na hora.
- **`components/prospection/ProspectionTable.tsx`**: nova coluna
  "Observações" com o botão que abre o painel.
- O nome (ou email, se o nome não estiver definido) do usuário logado é
  usado automaticamente como autor de cada observação.

## Etapa 10 — Preparar integração futura com APIs ✅

O que foi feito nesta etapa (só reorganização interna — nenhuma tela mudou
de comportamento):

- **`services/providers/types.ts`**: interface `CompanySearchProvider`
  (`search(filters) => Promise<Company[]>`) que qualquer fonte de dados de
  empresas precisa seguir.
- **`services/providers/mockCompanyProvider.ts`**: a lógica de busca mock da
  Etapa 4 foi movida para cá, sem nenhuma mudança de comportamento.
- **`services/providers/apiCompanyProvider.ts`**: stub documentado passo a
  passo para quando a API real (Receita Federal, ReceitaWS, CNPJ.ws, Serpro
  etc.) for definida.
- **`lib/config.ts`**: `COMPANY_DATA_SOURCE`, lido da variável de ambiente
  `NEXT_PUBLIC_COMPANY_DATA_SOURCE` (`mock` por padrão).
- **`services/companySearch.ts`**: virou só um "roteador" — escolhe entre
  mock e API real com base em `COMPANY_DATA_SOURCE`. `hooks/useCompanySearch.ts`
  e toda a tela de Buscar Empresas continuam exatamente iguais, pois a
  assinatura da função não mudou.
- **Selo "Dados simulados"** na tela Buscar Empresas, visível apenas quando
  a fonte de dados ainda é mock — some sozinho quando a API real for
  ativada.

### Como conectar uma API real no futuro

1. Implementar `services/providers/apiCompanyProvider.ts` seguindo os
   comentários já deixados no arquivo (montar a query a partir dos filtros,
   chamar a API, mapear a resposta para o tipo `Company`).
2. Colocar a URL/chave da API em variáveis de ambiente (nunca no código).
3. Definir `NEXT_PUBLIC_COMPANY_DATA_SOURCE=api` no `.env.local`.

Nenhuma tela, hook ou componente precisa ser tocado além disso.

---

## Modo demonstração (sem Supabase)

O sistema **não depende do Supabase para rodar**. Se `NEXT_PUBLIC_SUPABASE_URL`
e `NEXT_PUBLIC_SUPABASE_ANON_KEY` não estiverem definidas, o app entra
automaticamente em modo demonstração:

- **Login**: qualquer email e senha entram (não há servidor para validar).
- **Dados**: prospecções e observações são salvos no `localStorage` do
  próprio navegador, através de `lib/mockStore.ts` — sobrevivem a
  recarregamentos de página, mas não saem do dispositivo nem são
  compartilhados entre usuários.
- **Build**: `npm run build` funciona normalmente sem nenhuma variável de
  ambiente configurada — nada quebra por falta de configuração.
- Um aviso discreto aparece no login e no topo das telas internas avisando
  que os dados são locais.

Isso é resolvido nos bastidores por `lib/supabase.ts` (expõe
`isSupabaseConfigured`), `lib/mockAuth.ts` (login mock) e
`lib/mockStore.ts` (prospecções/observações mock). Todos os `services/*`
checam essa flag e alternam entre Supabase real e os mocks — nenhuma tela,
hook ou componente precisa saber qual dos dois está em uso.

Quando quiser dados reais e persistentes entre dispositivos, basta
preencher as duas variáveis no `.env.local` (veja `.env.local.example`) e
rodar o `supabase/schema.sql` — o app passa a usar o Supabase de verdade
automaticamente, sem nenhuma mudança de código.

---

## Roadmap concluído ✅

As 10 etapas do briefing foram implementadas:

1. Estrutura do projeto
2. Login
3. Dashboard
4. Buscar Empresas (filtros)
5. Cards de empresas
6. Importação real (com checagem de CNPJ duplicado)
7. Minha Prospecção
8. Alteração rápida de status
9. Histórico de observações
10. Preparação para integração com APIs reais

O sistema cobre o fluxo completo pedido: pesquisar → encontrar → selecionar
→ importar → controlar o andamento dos contatos — nada além disso, como
definido no objetivo original.
