import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * true somente quando as duas variáveis de ambiente do Supabase existem.
 * Todo serviço que fala com o Supabase (auth, prospecção, observações,
 * importação, dashboard) checa esta flag primeiro e usa dados mock
 * salvos no navegador quando ela for false — o app nunca quebra por
 * falta de configuração.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured && typeof window !== "undefined") {
  // eslint-disable-next-line no-console
  console.warn(
    "[Horus Leads] Supabase não configurado — rodando em modo demonstração com dados mock salvos neste navegador. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY em .env.local para usar dados reais."
  );
}

// Uma URL/chave placeholder válidas evitam que createClient() lance erro e
// quebre o build/runtime quando as variáveis não estão definidas. Enquanto
// isSupabaseConfigured for false, nenhum serviço chama este client de fato.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "public-anon-key-placeholder"
);
