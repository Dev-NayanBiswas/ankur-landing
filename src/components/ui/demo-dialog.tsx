"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { amberButton } from "@/lib/classes";
import { validateDemo, type DemoField } from "@/lib/demo";
import { useLanguage } from "@/lib/language";
import { WHATSAPP_URL } from "@/lib/site";

type DemoContextValue = {
  openDemo: () => void;
};

const DemoReactContext = createContext<DemoContextValue | null>(null);

export function useDemo(): DemoContextValue {
  const value = useContext(DemoReactContext);
  if (!value) throw new Error("useDemo must be used within DemoProvider");
  return value;
}

export function DemoButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openDemo } = useDemo();
  return (
    <button type="button" className={className} onClick={openDemo}>
      {children}
    </button>
  );
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<DemoField | null>(null);
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [phone, setPhone] = useState("");
  const titleId = useId();
  const firstField = useRef<HTMLInputElement>(null);
  const openDemo = useCallback(() => {
    setDone(false);
    setError(null);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement;
    firstField.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateDemo({ name, school, phone });
    if (!result.ok) {
      setError(result.field);
      return;
    }
    setError(null);
    setDone(true);
  }

  return (
    <DemoReactContext.Provider value={{ openDemo }}>
      {children}
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/45 p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="glass w-full max-w-lg rounded-3xl p-6 text-ink"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h2 id={titleId} className="text-2xl font-extrabold tracking-tight">
                  {done ? t.demo.thanksTitle : t.demo.title}
                </h2>
                <button
                  type="button"
                  className="rounded-full p-2 text-muted"
                  aria-label={t.demo.close}
                  onClick={() => setOpen(false)}
                >
                  <X aria-hidden className="size-5" />
                </button>
              </div>
              {done ? (
                <div className="mt-4 space-y-4">
                  <p className="text-muted">{t.demo.thanks}</p>
                  <a
                    className="inline-flex min-h-11 items-center font-extrabold text-teal underline-offset-4 hover:underline"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </div>
              ) : (
                <form className="mt-4 space-y-4" onSubmit={onSubmit}>
                  <p className="text-muted">{t.demo.body}</p>
                  <Field
                    inputRef={firstField}
                    label={t.demo.name}
                    value={name}
                    autoComplete="name"
                    error={error === "name" ? t.demo.errors.name : undefined}
                    onChange={setName}
                  />
                  <Field
                    label={t.demo.school}
                    value={school}
                    autoComplete="organization"
                    error={error === "school" ? t.demo.errors.school : undefined}
                    onChange={setSchool}
                  />
                  <Field
                    label={t.demo.phone}
                    value={phone}
                    autoComplete="tel"
                    inputMode="tel"
                    error={error === "phone" ? t.demo.errors.phone : undefined}
                    onChange={setPhone}
                  />
                  <button type="submit" className={`${amberButton} w-full`}>
                    {t.demo.submit}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </DemoReactContext.Provider>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  autoComplete,
  inputMode,
  inputRef,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
  inputMode?: "tel";
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-3 text-ink"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
