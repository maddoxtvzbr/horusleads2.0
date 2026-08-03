"use client";

import { FormEvent, useState } from "react";
import { X, Send, Loader2, History } from "lucide-react";
import { Prospection } from "@/types/prospection";
import { ProspectionStatus } from "@/types/status";
import { StatusSelect } from "@/components/prospection/StatusSelect";
import { useNotes } from "@/hooks/useNotes";
import { formatPhone, formatDateTime } from "@/utils/format";

interface ProspectionDrawerProps {
  prospection: Prospection;
  currentUserLabel: string;
  onClose: () => void;
  onStatusChange: (prospectionId: string, status: ProspectionStatus) => void;
}

export function ProspectionDrawer({
  prospection,
  currentUserLabel,
  onClose,
  onStatusChange,
}: ProspectionDrawerProps) {
  const { notes, loading, submitting, submitNote } = useNotes(prospection.id);
  const [texto, setTexto] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!texto.trim()) return;
    const success = await submitNote(currentUserLabel, texto);
    if (success) setTexto("");
  }

  return (
    <div className="fixed inset-0 z-30 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-hidden="true" />

      <div className="relative flex h-full w-full max-w-md flex-col bg-surface shadow-card-hover dark:bg-surface-dark-subtle">
        <div className="flex items-start justify-between gap-3 border-b border-border p-5 dark:border-border-dark">
          <div className="min-w-0">
            <p className="truncate font-semibold">{prospection.nomeFantasia}</p>
            <p className="truncate text-sm text-ink-muted dark:text-ink-faint">
              {prospection.razaoSocial}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="shrink-0 rounded-lg p-1.5 text-ink-faint transition hover:bg-surface-muted hover:text-ink dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverted"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-3 border-b border-border p-5 text-sm dark:border-border-dark">
          <div className="flex items-center justify-between">
            <span className="text-ink-muted dark:text-ink-faint">Status</span>
            <StatusSelect
              status={prospection.status}
              onChange={(status) => onStatusChange(prospection.id, status)}
            />
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-ink-muted dark:text-ink-faint">
            <span>{prospection.cidade} - {prospection.estado}</span>
            <span>{prospection.telefone ? formatPhone(prospection.telefone) : "Sem telefone"}</span>
            <span className="col-span-2 truncate">{prospection.email ?? "Sem email"}</span>
            <span className="col-span-2">
              Responsável: {prospection.responsavel ?? "—"}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center gap-1.5 px-5 pt-4">
            <History size={14} className="text-ink-faint" />
            <p className="text-sm font-medium">Observações</p>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-3">
            {loading ? (
              <div className="flex flex-col gap-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-14 animate-pulse rounded-xl bg-surface-muted dark:bg-surface-dark-muted"
                  />
                ))}
              </div>
            ) : notes.length === 0 ? (
              <p className="py-6 text-center text-sm text-ink-faint">
                Nenhuma observação registrada ainda.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-border p-3 text-sm dark:border-border-dark"
                  >
                    <div className="mb-1 flex items-center justify-between gap-2 text-xs text-ink-faint">
                      <span className="truncate">{note.usuario}</span>
                      <span className="shrink-0">{formatDateTime(note.data)}</span>
                    </div>
                    <p className="whitespace-pre-wrap text-ink dark:text-ink-inverted">
                      {note.texto}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-2 border-t border-border p-4 dark:border-border-dark"
          >
            <textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Adicionar observação..."
              rows={2}
              className="flex-1 resize-none rounded-xl border border-border bg-surface px-3 py-2 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-border-dark dark:bg-surface-dark-muted dark:text-ink-inverted"
            />
            <button
              type="submit"
              disabled={submitting || !texto.trim()}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Adicionar observação"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
