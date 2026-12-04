"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Prompt = { title: string; message: string; action: string; reason?: boolean };
type Ask = (prompt: Prompt) => Promise<FormData | null>;
const DialogContext = createContext<Ask | null>(null);

export function ActionDialogProvider({ children }: { children: React.ReactNode }) {
  const [prompt, setPrompt] = useState<(Prompt & { id: number }) | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef<((result: FormData | null) => void) | null>(null);
  const sequence = useRef(0);

  useEffect(() => {
    if (prompt && !dialog.current?.open) dialog.current?.showModal();
  }, [prompt]);

  const ask = useCallback((next: Prompt) => {
    if (pending.current) return Promise.resolve(null);
    return new Promise<FormData | null>((resolve) => {
      pending.current = resolve;
      setPrompt({ ...next, id: ++sequence.current });
    });
  }, []);

  function finish(value: FormData | null) {
    const resolve = pending.current;
    pending.current = null;
    if (dialog.current?.open) dialog.current.close();
    resolve?.(value);
  }

  return (
    <DialogContext.Provider value={ask}>
      {children}
      <dialog ref={dialog} aria-labelledby="action-dialog-title" aria-describedby="action-dialog-description"
        className="action-dialog" onClose={() => { if (!dialog.current?.open && pending.current) finish(null); }}>
        {prompt && (
          <form key={prompt.id} onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const reason = data.get("reason");
            if (typeof reason === "string" && reason.trim().length < 3) {
              const field = event.currentTarget.elements.namedItem("reason");
              if (field instanceof HTMLTextAreaElement) {
                field.setCustomValidity("Enter at least three characters.");
                field.reportValidity();
              }
              return;
            }
            finish(data);
          }}>
            <h2 id="action-dialog-title" className="serif text-3xl">{prompt.title}</h2>
            <p id="action-dialog-description" className="mt-2 text-sm text-[var(--muted)]">{prompt.message}</p>
            {prompt.reason && (
              <label className="mt-4 block text-sm">
                Reason
                <textarea name="reason" required minLength={3} maxLength={500} rows={3}
                  className="mt-1 block w-full border border-[var(--ink)]/30 bg-transparent p-2"
                  onChange={(event) => event.currentTarget.setCustomValidity("")} />
              </label>
            )}
            <div className="mt-6 flex flex-wrap justify-end gap-4">
              <button type="button" onClick={() => finish(null)} className="text-link px-2">Cancel</button>
              <button className="bg-[var(--green)] px-4 py-2 text-[var(--cream)] hover:bg-[#243a2e]">{prompt.action}</button>
            </div>
          </form>
        )}
      </dialog>
    </DialogContext.Provider>
  );
}

export function useActionDialog() {
  const ask = useContext(DialogContext);
  if (!ask) throw new Error("ActionDialogProvider is required.");
  return ask;
}
