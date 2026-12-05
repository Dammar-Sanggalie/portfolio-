import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactNotifyPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";

const isNotConfigured = (value: string) =>
  !value || value.includes("YOUR-") || value.includes("your-");

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const stripNewlines = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: Request) {
  let payload: ContactNotifyPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Body JSON tidak valid." },
      { status: 400 }
    );
  }

  const name = stripNewlines(payload.name || "");
  const email = stripNewlines(payload.email || "");
  const subject = stripNewlines(payload.subject || "") || "General Inquiry";
  const message = (payload.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { success: false, error: "Nama, email, dan pesan wajib diisi." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { success: false, error: "Format email tidak valid." },
      { status: 400 }
    );
  }

  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const notifyTo = (process.env.CONTACT_NOTIFY_TO || "").trim();
  const notifyFrom = (
    process.env.CONTACT_NOTIFY_FROM || "onboarding@resend.dev"
  ).trim();

  if (isNotConfigured(apiKey) || isNotConfigured(notifyTo)) {
    console.warn(
      "[notify-contact] RESEND_API_KEY / CONTACT_NOTIFY_TO belum diisi — notifikasi email dilewati."
    );
    return NextResponse.json(
      {
        success: false,
        code: "EMAIL_NOT_CONFIGURED",
        error: "Notifikasi email belum dikonfigurasi.",
      },
      { status: 503 }
    );
  }

  const receivedAt = new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
  });

  const html = `<div style="margin:0;padding:32px;background:#1b2318;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:560px;margin:0 auto;background:#212b1d;border:1px solid #364531;border-radius:16px;padding:24px">
    <p style="margin:0 0 14px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#cef06a;font-weight:700">Pesan Baru — Portofolio</p>
    <h2 style="margin:0 0 16px;font-size:20px;color:#f4efe2">${escapeHtml(subject)}</h2>
    <p style="margin:0 0 6px;font-size:13px;color:#f4efe2"><strong>Dari:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
    <p style="margin:0 0 20px;font-size:13px;color:#f4efe2"><strong>Waktu:</strong> ${escapeHtml(receivedAt)} WIB</p>
    <div style="padding:16px;border:1px solid #364531;border-radius:12px;background:#1b2318;color:#f4efe2;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div>
    <p style="margin:20px 0 0;font-size:12px;color:#9aa38f">Balas email ini untuk langsung menghubungi pengirim (Reply-To sudah diatur).</p>
  </div>
</div>`;

  const text = [
    `Nama: ${name}`,
    `Email: ${email}`,
    `Subjek: ${subject}`,
    `Waktu: ${receivedAt} WIB`,
    "",
    message,
  ].join("\n");

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Portfolio Contact <${notifyFrom}>`,
        to: [notifyTo],
        subject: `[Portofolio] ${subject} — dari ${name}`,
        reply_to: email,
        html,
        text,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("[notify-contact] Resend gagal:", response.status, detail);
      return NextResponse.json(
        {
          success: false,
          code: "EMAIL_FAILED",
          error: "Gagal mengirim notifikasi email.",
        },
        { status: 502 }
      );
    }

    const data = (await response.json().catch(() => null)) as {
      id?: string;
    } | null;

    return NextResponse.json({ success: true, id: data?.id ?? null });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown error";
    console.error("[notify-contact] Network error:", detail);
    return NextResponse.json(
      {
        success: false,
        code: "EMAIL_FAILED",
        error: "Gagal menghubungi layanan email.",
      },
      { status: 502 }
    );
  }
}