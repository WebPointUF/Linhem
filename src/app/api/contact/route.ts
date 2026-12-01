import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Tar emot kontaktformuläret och mejlar det via Resend (https://resend.com).
 * Sätt dessa miljövariabler (t.ex. i Vercel):
 *   RESEND_API_KEY      – API-nyckel från Resend
 *   CONTACT_TO_EMAIL    – adressen som ska ta emot meddelanden
 *   CONTACT_FROM_EMAIL  – avsändare, t.ex. "LinHem <kontakt@linhem.se>" (domänen måste vara verifierad hos Resend)
 * Saknas nyckeln svarar vi 503 så att formuläret visar ett tydligt fel i stället för att låtsas skicka.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ogiltig förfrågan." }, { status: 400 });
  }

  // Dolt fält som bara robotar fyller i: låtsas att det gick bra, skicka inget.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const firstName = clean(body.firstName, 80);
  const lastName = clean(body.lastName, 80);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);

  const errors: Record<string, string> = {};
  if (!firstName) errors.firstName = "Fyll i förnamn.";
  if (!lastName) errors.lastName = "Fyll i efternamn.";
  if (!EMAIL_RE.test(email)) errors.email = "Fyll i en giltig e-postadress.";
  if (!message) errors.message = "Skriv ett meddelande.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("Kontaktformuläret saknar RESEND_API_KEY eller CONTACT_TO_EMAIL.");
    return NextResponse.json(
      { error: "Formuläret är inte kopplat till någon e-posttjänst än. Kontakta oss i butiken tills vidare." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "LinHem <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Nytt meddelande från ${firstName} ${lastName}`,
      text: `Namn: ${firstName} ${lastName}\nE-post: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend svarade", res.status, await res.text());
    return NextResponse.json({ error: "Meddelandet kunde inte skickas just nu. Försök igen om en stund." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
