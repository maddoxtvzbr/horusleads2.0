"use client";

import { AppUser } from "@/types/user";

/**
 * Login de demonstração: qualquer email + senha entra, sem checar nada em
 * um servidor (não existe um para checar). A sessão fica salva no
 * localStorage para sobreviver a um recarregamento de página.
 */

const SESSION_KEY = "horus-leads:mock:session";
const AUTH_EVENT = "horus-leads:mock:auth-changed";

export interface MockAuthResult {
  user: AppUser | null;
  error: string | null;
}

function readSession(): AppUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AppUser) : null;
  } catch {
    return null;
  }
}

function writeSession(user: AppUser | null) {
  if (typeof window === "undefined") return;
  if (user) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(SESSION_KEY);
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export async function signIn(email: string, password: string): Promise<MockAuthResult> {
  if (!email || !password) {
    return { user: null, error: "Preencha email e senha para continuar." };
  }
  const user: AppUser = { id: "demo-user", email, nome: null };
  writeSession(user);
  return { user, error: null };
}

export async function signOut(): Promise<void> {
  writeSession(null);
}

export async function getCurrentUser(): Promise<AppUser | null> {
  return readSession();
}

/** Notifica quem estiver ouvindo (ex: useAuth) sobre login/logout no modo demo. */
export function subscribe(callback: (user: AppUser | null) => void): () => void {
  function handleChange() {
    callback(readSession());
  }
  window.addEventListener(AUTH_EVENT, handleChange);
  window.addEventListener("storage", handleChange);
  return () => {
    window.removeEventListener(AUTH_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

export { readSession };
