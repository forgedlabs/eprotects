import { quoteFormConfig, siteConfig } from "@/lib/config";

const FIELDS = ["name", "company", "email", "phone", "location", "service", "startDate", "message"] as const;
type Field = (typeof FIELDS)[number];

const MAX_LENGTH: Record<Field, number> = {
  name: 200,
  company: 200,
  email: 254,
  phone: 50,
  location: 200,
  service: 100,
  startDate: 20,
  message: 5000,
};

function error(message: string, status: number): Response {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request): Promise<Response> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return error("Invalid request.", 400);
  }
  if (typeof raw !== "object" || raw === null) return error("Invalid request.", 400);
  const input = raw as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field.
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const data = {} as Record<Field, string>;
  for (const field of FIELDS) {
    const value = typeof input[field] === "string" ? input[field].trim() : "";
    if (value.length > MAX_LENGTH[field]) return error("One of the fields is too long.", 400);
    data[field] = value;
  }

  if (!data.name || !data.email || !data.service) {
    return error("Please fill in your name, email and the service required.", 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return error("Please enter a valid email address.", 400);
  }
  if (!quoteFormConfig.services.includes(data.service)) {
    return error("Please select a service from the list.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Quote form: RESEND_API_KEY is not set");
    return error("The form is temporarily unavailable.", 503);
  }

  // Keep the subject on one line whatever the visitor typed.
  const subject = `Quote request from ${data.name}${data.company ? ` (${data.company})` : ""}`.replace(
    /[\r\n]+/g,
    " "
  );
  const text = [
    `Name: ${data.name}`,
    `Company: ${data.company || "—"}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "—"}`,
    `Location: ${data.location || "—"}`,
    `Service required: ${data.service}`,
    `Required start date: ${data.startDate || "—"}`,
    "",
    "Message:",
    data.message || "—",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: quoteFormConfig.fromEmail,
      to: [siteConfig.contact.email],
      reply_to: data.email,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Quote form: Resend responded", res.status, await res.text());
    return error("Your request could not be sent.", 502);
  }

  return Response.json({ ok: true });
}
