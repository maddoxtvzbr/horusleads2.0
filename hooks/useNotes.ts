"use client";

import { useEffect, useState } from "react";
import { Note } from "@/types/prospection";
import { getNotes, addNote } from "@/services/notes";

interface UseNotesResult {
  notes: Note[];
  loading: boolean;
  submitting: boolean;
  submitNote: (usuario: string, texto: string) => Promise<boolean>;
}

export function useNotes(prospectionId: string | null): UseNotesResult {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!prospectionId) {
      setNotes([]);
      return;
    }

    let active = true;
    setLoading(true);

    getNotes(prospectionId).then((data) => {
      if (!active) return;
      setNotes(data);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [prospectionId]);

  async function submitNote(usuario: string, texto: string): Promise<boolean> {
    const trimmed = texto.trim();
    if (!prospectionId || !trimmed) return false;

    setSubmitting(true);
    const note = await addNote(prospectionId, usuario, trimmed);
    setSubmitting(false);

    if (!note) return false;

    setNotes((current) => [note, ...current]);
    return true;
  }

  return { notes, loading, submitting, submitNote };
}
