import { Phone, MessageCircle, Mail, Globe, Tag, UserPlus, Loader2, Check } from "lucide-react";
import { Company } from "@/types/company";
import { formatCnpj, formatPhone, onlyDigits } from "@/utils/format";

interface CompanyCardProps {
  company: Company;
  onImport: (company: Company) => void;
  isImporting?: boolean;
  isImported?: boolean;
}

function InfoRow({
  icon: Icon,
  children,
}: {
  icon: typeof Phone;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-ink-muted dark:text-ink-faint">
      <Icon size={14} className="shrink-0 text-ink-faint" />
      <span className="truncate">{children}</span>
    </div>
  );
}

export function CompanyCard({ company, onImport, isImporting = false, isImported = false }: CompanyCardProps) {
  const whatsappHref = company.whatsapp
    ? `https://wa.me/55${onlyDigits(company.whatsapp)}`
    : null;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card transition hover:shadow-card-hover dark:border-border-dark dark:bg-surface-dark-subtle">
      <div>
        <p className="font-semibold leading-snug">{company.nomeFantasia}</p>
        <p className="text-sm text-ink-muted dark:text-ink-faint">{company.razaoSocial}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-faint">
        <span>{company.cidade} - {company.estado}</span>
        <span>·</span>
        <span>{formatCnpj(company.cnpj)}</span>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-border pt-4 dark:border-border-dark">
        <InfoRow icon={Phone}>
          {company.telefone ? formatPhone(company.telefone) : "Sem telefone"}
        </InfoRow>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-ink-muted transition hover:text-accent dark:text-ink-faint"
          >
            <MessageCircle size={14} className="shrink-0 text-ink-faint" />
            <span className="truncate">{formatPhone(company.whatsapp!)}</span>
          </a>
        ) : (
          <InfoRow icon={MessageCircle}>Sem WhatsApp</InfoRow>
        )}

        {company.email ? (
          <a
            href={`mailto:${company.email}`}
            className="flex items-center gap-2 text-sm text-ink-muted transition hover:text-accent dark:text-ink-faint"
          >
            <Mail size={14} className="shrink-0 text-ink-faint" />
            <span className="truncate">{company.email}</span>
          </a>
        ) : (
          <InfoRow icon={Mail}>Sem email</InfoRow>
        )}

        {company.site ? (
          <a
            href={company.site}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-ink-muted transition hover:text-accent dark:text-ink-faint"
          >
            <Globe size={14} className="shrink-0 text-ink-faint" />
            <span className="truncate">{company.site.replace(/^https?:\/\//, "")}</span>
          </a>
        ) : (
          <InfoRow icon={Globe}>Sem site</InfoRow>
        )}

        <InfoRow icon={Tag}>
          {company.cnaePrincipal} · {company.cnaeDescricao}
        </InfoRow>
      </div>

      <button
        onClick={() => onImport(company)}
        disabled={isImporting || isImported}
        className={`mt-1 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
          isImported
            ? "cursor-default bg-status-cliente/10 text-status-cliente"
            : "bg-accent text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
        }`}
      >
        {isImported ? (
          <Check size={15} />
        ) : isImporting ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <UserPlus size={15} />
        )}
        {isImported ? "Já importada" : isImporting ? "Importando..." : "Importar para Minha Prospecção"}
      </button>
    </div>
  );
}
