"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProspectionStatus, STATUS_LIST, getStatusConfig } from "@/types/status";
import { STATUS_BADGE_CLASSES } from "@/components/prospection/StatusBadge";

interface StatusSelectProps {
  status: ProspectionStatus;
  onChange: (status: ProspectionStatus) => void;
  disabled?: boolean;
}

export function StatusSelect({ status, onChange, disabled = false }: StatusSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = getStatusConfig(status);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => !disabled && setOpen((v) => !v)}
        disabled={disabled}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition ${
          STATUS_BADGE_CLASSES[status]
        } ${disabled ? "opacity-60" : "cursor-pointer hover:brightness-95"}`}
      >
        <span aria-hidden>{current.emoji}</span>
        {current.label}
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-1.5 w-52 overflow-hidden rounded-xl border border-border bg-surface py-1 shadow-card-hover dark:border-border-dark dark:bg-surface-dark-subtle">
          {STATUS_LIST.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setOpen(false);
                if (option.value !== status) onChange(option.value);
              }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition hover:bg-surface-muted dark:hover:bg-surface-dark-muted ${
                option.value === status
                  ? "font-medium text-ink dark:text-ink-inverted"
                  : "text-ink-muted dark:text-ink-faint"
              }`}
            >
              <span aria-hidden>{option.emoji}</span>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
