import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: string;
  email?: string;
  organization?: string;
  selectedArea?: string;
  challenge?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getEnv(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const organization = (body.organization ?? "").trim();
  const selectedArea = (body.selectedArea ?? "").trim() || "General Inquiry";
  const challenge = (body.challenge ?? "").trim();

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!email || !isEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!challenge || challenge.length < 15) {
    return NextResponse.json(
      { error: "Please describe your problem or goal (at least 15 characters)." },
      { status: 400 }
    );
  }
  if (name.length > 120 || email.length > 200 || organization.length > 200 || selectedArea.length > 120 || challenge.length > 6000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const host = getEnv("SMTP_HOST") ?? "smtp.hostinger.com";
  const port = Number(getEnv("SMTP_PORT") ?? "465");
  const secure = (getEnv("SMTP_SECURE") ?? "true").toLowerCase() !== "false";
  const user = getEnv("SMTP_USER") ?? "info@softwdocs.site";
  const pass = getEnv("SMTP_PASS");
  const to = getEnv("CONTACT_TO_EMAIL") ?? "info@softwdocs.site";
  const from = getEnv("CONTACT_FROM_EMAIL") ?? user;

  if (!pass) {
    console.error("Contact form email is not configured: missing SMTP_PASS.");
    return NextResponse.json(
      { error: "Email service is not configured yet. Please try again later." },
      { status: 500 }
    );
  }

  const subject = `Project Inquiry — ${selectedArea} (${organization || name})`;
  const text = [
    "SOFTWDOCS — NEW PROJECT INQUIRY",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Organization / Product: ${organization || "Not specified"}`,
    `Primary Discipline: ${selectedArea}`,
    "",
    "Problem & Intended Outcome:",
    challenge,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111">
      <h2 style="margin:0 0 16px">New Project Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Organization / Product:</strong> ${escapeHtml(organization || "Not specified")}</p>
      <p><strong>Primary Discipline:</strong> ${escapeHtml(selectedArea)}</p>
      <hr style="border:none;border-top:1px solid #ddd;margin:20px 0" />
      <p><strong>Problem &amp; Intended Outcome</strong></p>
      <p style="white-space:pre-wrap">${escapeHtml(challenge)}</p>
    </div>
  `.trim();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"SoftwDocs Website" <${from}>`,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email failed.", error);
    return NextResponse.json(
      { error: "Could not send your message right now. Please try again." },
      { status: 500 }
    );
  }
}
