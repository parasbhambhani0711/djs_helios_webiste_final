import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const COLLABORATION_LABELS: Record<string, string> = {
  "Title Partner": "Financial Sponsorship",
  "Technical Partner": "Technical / Component Support",
  "Gold Partner": "Manufacturing / Software",
};

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || process.env.RESEND_TO_EMAIL;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "DJS Helios <onboarding@resend.dev>";

    if (!apiKey || !receiverEmail) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const type: "partnership" | "contact" =
      body.type === "partnership" ? "partnership" : "contact";

    const fullName = String(body.fullName || body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const organization = String(body.organization || "").trim();
    const category = String(body.category || "").trim();
    const subjectInput = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (fullName.length < 2 || !email.includes("@") || message.length < 5) {
      return NextResponse.json(
        { error: "Please fill in your name, a valid email, and a message." },
        { status: 400 }
      );
    }

    const collaborationLabel =
      COLLABORATION_LABELS[category] || category || "General";

    const subject =
      type === "partnership"
        ? `[Partnership — ${collaborationLabel}] ${organization || fullName}`
        : `[Website Contact] ${subjectInput || fullName}`;

    const rows: Array<[string, string]> = [
      ["Inquiry Type", type === "partnership" ? "Partnership Inquiry" : "General Contact"],
      ["Full Name", fullName],
      ["Email", email],
      ...(phone ? [["Phone", phone] as [string, string]] : []),
      ...(organization
        ? [["Organization", organization] as [string, string]]
        : []),
      ...(type === "partnership"
        ? [["Collaboration Type", collaborationLabel] as [string, string]]
        : []),
      ...(subjectInput ? [["Subject", subjectInput] as [string, string]] : []),
    ];

    const tableRowsHtml = rows
      .map(
        ([label, val]) => `
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #222;color:#a1a1aa;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;width:170px;">
              ${escapeHtml(label)}
            </td>
            <td style="padding:10px 14px;border-bottom:1px solid #222;color:#ffffff;font-size:14px;">
              ${escapeHtml(val)}
            </td>
          </tr>`
      )
      .join("");

    const html = `
      <div style="background:#09090b;color:#ffffff;font-family:Arial,sans-serif;padding:28px;border:1px solid #27272a;">
        <div style="border-left:4px solid #F2B84B;padding-left:14px;margin-bottom:22px;">
          <p style="margin:0;color:#F2B84B;font-size:11px;font-weight:bold;letter-spacing:0.14em;text-transform:uppercase;">
            DJS Helios · Website Submission
          </p>
          <h2 style="margin:6px 0 0;font-size:20px;color:#ffffff;">
            ${escapeHtml(subject)}
          </h2>
        </div>

        <table style="width:100%;border-collapse:collapse;background:#111114;border:1px solid #27272a;">
          ${tableRowsHtml}
        </table>

        <div style="margin-top:20px;padding:16px;background:#111114;border:1px solid #27272a;">
          <p style="margin:0 0 8px;color:#F2B84B;font-size:11px;font-weight:bold;letter-spacing:0.12em;text-transform:uppercase;">
            Message
          </p>
          <p style="margin:0;color:#e4e4e7;font-size:14px;line-height:1.65;white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [receiverEmail],
      replyTo: email,
      subject,
      html,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to send email via Resend." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while sending your inquiry." },
      { status: 500 }
    );
  }
}