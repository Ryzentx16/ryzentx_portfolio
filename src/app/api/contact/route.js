import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;
const LIMITS = { senderEmail: 254, subject: 200, message: 5000 };

const fail = (error, status) => NextResponse.json({ error }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  const fields = {};
  for (const [name, limit] of Object.entries(LIMITS)) {
    const value = body?.[name];
    if (typeof value !== "string" || !value.trim() || value.length > limit) {
      return fail(`Please check the ${name} field.`, 400);
    }
    fields[name] = value.trim();
  }
  if (!EMAIL_PATTERN.test(fields.senderEmail)) {
    return fail("Please enter a valid email address.", 400);
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return fail("The contact form is not available right now.", 503);
  }

  try {
    // Resend only sends from verified domains, so the visitor goes in reply_to.
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL || "onboarding@resend.dev",
      to: CONTACT_TO_EMAIL,
      reply_to: fields.senderEmail,
      subject: fields.subject.replace(/[\r\n]+/g, " "),
      text: `From: ${fields.senderEmail}\n\n${fields.message}`,
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error("Contact form: sending failed:", e.message);
    return fail("The message could not be sent. Please try again later.", 502);
  }

  return NextResponse.json({ ok: true });
}
