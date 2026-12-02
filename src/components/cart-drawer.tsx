"use client";

import { ChangeEvent, FormEvent, useEffect, useId, useRef, useState } from "react";
import { formatLkr, normalizePhone, resolveLine, WHATSAPP_NUMBER } from "@/data/catalog";
import { useCart } from "@/components/cart-provider";

type Fields = { name: string; address: string; phone: string };
type Errors = Partial<Record<keyof Fields | "cart", string>>;

const emptyFields: Fields = { name: "", address: "", phone: "" };

export function CartDrawer() {
  const { items, open, setOpen, setQty, removeItem, clear } = useCart();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const lines = items
    .map((item) => {
      const resolved = resolveLine(item);
      return resolved ? { ...resolved, item } : null;
    })
    .filter((line) => line !== null);

  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.querySelector<HTMLElement>("button, input, textarea, a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, setOpen]);

  if (!open) return null;

  function validate(): Errors {
    const next: Errors = {};
    if (lines.length === 0) next.cart = "Add a product before sending the order.";
    if (fields.name.trim().length < 2) next.name = "Enter the full name for the delivery.";
    if (fields.address.trim().length < 8) next.address = "Enter the delivery address.";
    if (!normalizePhone(fields.phone)) {
      next.phone = "Enter a Sri Lankan mobile number, like 076 002 1431.";
    }
    return next;
  }

  function buildMessage() {
    const phone = normalizePhone(fields.phone) ?? fields.phone.trim();
    const itemLines = lines.map((line) => {
      return `• ${line.product.name} (${line.product.nameSi}) — ${line.size.label} × ${line.item.qty} — ${formatLkr(line.lineTotal)}`;
    });
    return [
      "Parthana Products order",
      "",
      `Customer: ${fields.name.trim()}`,
      `Phone: ${phone}`,
      `Address: ${fields.address.trim()}`,
      "",
      "Items:",
      ...itemLines,
      "",
      `Total: ${formatLkr(total)}`,
    ].join("\n");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-deep/60" aria-label="Close order" onClick={() => setOpen(false)} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="cart-panel relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-paper shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <h2 id={titleId} className="text-xl font-semibold text-deep">
              Your order
            </h2>
            <p className="text-sm text-ink/65" lang="si">
              ඔබේ ඇණවුම
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink/70">
              Your order is empty. Add a product and the pack size you want.
            </p>
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => (
                <li key={line.item.key} className="rounded-2xl border border-line p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-deep">{line.product.name}</p>
                      <p className="text-xs text-ink/60" lang="si">
                        {line.product.nameSi} · {line.size.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.item.key)}
                      className="text-xs font-semibold text-brand underline-offset-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-full border border-line">
                      <button
                        type="button"
                        className="h-10 w-10 text-lg"
                        aria-label={`Decrease ${line.product.name}`}
                        onClick={() => setQty(line.item.key, line.item.qty - 1)}
                      >
                        −
                      </button>
                      <span className="min-w-6 text-center text-sm font-semibold">{line.item.qty}</span>
                      <button
                        type="button"
                        className="h-10 w-10 text-lg"
                        aria-label={`Increase ${line.product.name}`}
                        onClick={() => setQty(line.item.key, line.item.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm font-semibold">{formatLkr(line.lineTotal)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {lines.length > 0 ? (
            <button type="button" onClick={clear} className="mt-3 text-xs font-semibold text-ink/60 hover:text-ink">
              Clear order
            </button>
          ) : null}
        </div>

        <form noValidate onSubmit={onSubmit} className="shrink-0 space-y-3 border-t border-line px-5 py-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-ink/70">Total</span>
            <span className="text-lg font-semibold text-deep">{formatLkr(total)}</span>
          </div>
          {errors.cart ? <p className="text-sm text-red-800">{errors.cart}</p> : null}
          <Field
            label="Full name"
            labelSi="සම්පූර්ණ නම"
            value={fields.name}
            error={errors.name}
            autoComplete="name"
            onChange={(name) => setFields((current) => ({ ...current, name }))}
          />
          <Field
            label="Address"
            labelSi="ලිපිනය"
            value={fields.address}
            error={errors.address}
            autoComplete="street-address"
            multiline
            onChange={(address) => setFields((current) => ({ ...current, address }))}
          />
          <Field
            label="Phone number"
            labelSi="දුරකථන අංකය"
            value={fields.phone}
            error={errors.phone}
            autoComplete="tel"
            inputMode="tel"
            onChange={(phone) => setFields((current) => ({ ...current, phone }))}
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-semibold text-cream hover:bg-deep"
          >
            Send order on WhatsApp
          </button>
          <p className="text-center text-xs text-ink/60" lang="si">
            WhatsApp ඇණවුම යවන්න
          </p>
          {sent ? (
            <p className="text-sm text-brand">
              WhatsApp should open with your order. If it does not, allow pop-ups and send again.
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  labelSi,
  value,
  error,
  onChange,
  multiline = false,
  autoComplete,
  inputMode,
}: {
  label: string;
  labelSi: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  autoComplete?: string;
  inputMode?: "tel";
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    value,
    autoComplete,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": error ? errorId : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value),
    className: "mt-1 w-full rounded-xl border border-line bg-cream px-3 py-2.5 text-sm outline-none ring-gold focus:ring-2",
  };

  return (
    <label className="block text-sm font-medium text-ink" htmlFor={id}>
      {label}{" "}
      <span className="font-normal text-ink/60" lang="si">
        {labelSi}
      </span>
      {multiline ? <textarea {...shared} rows={3} /> : <input {...shared} inputMode={inputMode} />}
      {error ? (
        <span id={errorId} className="mt-1 block text-xs font-normal text-red-800">
          {error}
        </span>
      ) : null}
    </label>
  );
}
