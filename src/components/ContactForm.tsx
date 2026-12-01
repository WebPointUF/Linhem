"use client";

import { useState } from "react";

type Fields = "firstName" | "lastName" | "email" | "message";
type State = "idle" | "sending" | "sent" | "error";

const input =
  "w-full border border-espresso/30 bg-linen px-5 py-3 text-base text-espresso placeholder:text-espresso/40 focus:border-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso/60";
const labelCls = "mb-1.5 block text-[0.95rem]";
const hint = "ml-1.5 text-[0.85rem] text-cream/80";
const errCls = "mt-1.5 text-sm text-cream underline decoration-cream/60 underline-offset-4";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState("sending");
    setErrors({});
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setState("sent");
      } else if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        setState("error");
      } else {
        setServerError(json.error || "Något gick fel. Försök igen om en stund.");
        setState("error");
      }
    } catch {
      setServerError("Kunde inte nå servern. Kontrollera din uppkoppling och försök igen.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-cream/40 p-8">
        <p className="font-serif text-3xl">Tack för ditt meddelande!</p>
        <p className="mt-3 text-lg">Vi återkommer inom kort.</p>
        <button type="button" onClick={() => setState("idle")} className="mt-6 underline underline-offset-4">
          Skicka ett till meddelande
        </button>
      </div>
    );
  }

  const field = (name: Fields) => ({
    name,
    id: name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-fel` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-6" data-contact-form>
      <fieldset className="space-y-0">
        <legend className="mb-3 text-[1.05rem]">Namn</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className={labelCls}>Förnamn<span className={hint}>(krävs)</span></label>
            <input {...field("firstName")} type="text" autoComplete="given-name" maxLength={80} className={`${input} rounded-full`} />
            {errors.firstName && <p id="firstName-fel" className={errCls}>{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className={labelCls}>Efternamn<span className={hint}>(krävs)</span></label>
            <input {...field("lastName")} type="text" autoComplete="family-name" maxLength={80} className={`${input} rounded-full`} />
            {errors.lastName && <p id="lastName-fel" className={errCls}>{errors.lastName}</p>}
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="email" className={labelCls}>E-post<span className={hint}>(krävs)</span></label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={200} className={`${input} rounded-full`} />
        {errors.email && <p id="email-fel" className={errCls}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>Meddelande<span className={hint}>(krävs)</span></label>
        <textarea {...field("message")} rows={5} maxLength={5000} className={`${input} rounded-3xl`} />
        {errors.message && <p id="message-fel" className={errCls}>{errors.message}</p>}
      </div>

      {/* Fälla för robotar: dolt för människor */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Lämna tomt</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {serverError && (
        <p role="alert" className="rounded-2xl border border-cream/50 px-5 py-3">{serverError}</p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-espresso px-9 py-3.5 text-base text-cream transition-colors hover:bg-black disabled:opacity-60"
      >
        {state === "sending" ? "Skickar…" : "Skicka"}
      </button>
    </form>
  );
}
