import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta neutra, inspirada em Apple/Notion/Linear/Vercel
        surface: {
          DEFAULT: "#ffffff",
          subtle: "#fafafa",
          muted: "#f4f4f5",
          dark: "#0a0a0b",
          "dark-subtle": "#111113",
          "dark-muted": "#1a1a1d",
        },
        border: {
          DEFAULT: "#e4e4e7",
          dark: "#26262a",
        },
        accent: {
          DEFAULT: "#2563eb", // azul discreto, único acento de cor
          hover: "#1d4ed8",
        },
        ink: {
          DEFAULT: "#0a0a0b",
          muted: "#52525b",
          faint: "#a1a1aa",
          inverted: "#fafafa",
        },
        status: {
          novo: "#22c55e",
          contato: "#3b82f6",
          aguardando: "#eab308",
          orcamento: "#a855f7",
          negociacao: "#f97316",
          cliente: "#16a34a",
          perdido: "#ef4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(0 0 0 / 0.04), 0 1px 3px 0 rgb(0 0 0 / 0.06)",
        "card-hover": "0 4px 10px 0 rgb(0 0 0 / 0.06), 0 2px 4px 0 rgb(0 0 0 / 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
