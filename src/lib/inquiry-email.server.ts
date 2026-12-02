const RESEND_SEND_URL = "https://connector-gateway.lovable.dev/resend/emails";
const INQUIRY_FROM = "M Bee Jewelry <website@notifications.mbeejewelry.com>";
const INQUIRY_RECIPIENT = "MBeeJewelry@pm.me";

export interface InquiryNotificationData {
  first: string;
  last: string;
  email: string;
  phone: string;
  interest: string;
  budget: string;
  message: string;
}

export type InquiryNotificationResult =
  | { sent: true }
  | { sent: false; reason: "disabled" | "not_configured" }
  | { sent: false; reason: "provider_error"; status: number; detail: string }
  | { sent: false; reason: "request_failed"; detail: string };

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const replacements: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return replacements[character] ?? character;
  });
}

function displayValue(value: string) {
  return value || "Not provided";
}

export async function sendInquiryNotification(
  submissionId: string,
  data: InquiryNotificationData,
): Promise<InquiryNotificationResult> {
  if (process.env["INQUIRY_NOTIFICATIONS_ENABLED"] !== "true") {
    return { sent: false, reason: "disabled" };
  }

  const lovableApiKey = process.env["LOVABLE_API_KEY"];
  const resendApiKey = process.env["RESEND_API_KEY"];
  if (!lovableApiKey || !resendApiKey) {
    return { sent: false, reason: "not_configured" };
  }

  const fullName = `${data.first} ${data.last}`.replace(/\s+/g, " ").trim();
  const fields = [
    ["Name", fullName],
    ["Email", data.email],
    ["Phone", displayValue(data.phone)],
    ["Interest", data.interest],
    ["Budget", displayValue(data.budget)],
  ] as const;
  const fieldRows = fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#756a5d;vertical-align:top;">${label}</td><td style="padding:8px 0;color:#252525;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const message = escapeHtml(data.message).replace(/\r?\n/g, "<br />");
  const html = `<!doctype html><html><body style="margin:0;background:#ffffff;font-family:Arial,sans-serif;"><div style="max-width:640px;margin:0 auto;padding:32px 24px;color:#252525;"><p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a734d;">M Bee Jewelry</p><h1 style="font-size:28px;font-weight:normal;">New website inquiry</h1><table style="border-collapse:collapse;width:100%;margin:20px 0;">${fieldRows}</table><h2 style="font-size:18px;font-weight:normal;">Message</h2><p style="line-height:1.7;white-space:normal;">${message}</p><p style="margin-top:28px;font-size:12px;color:#756a5d;">Inquiry reference: ${escapeHtml(submissionId)}</p></div></body></html>`;
  const text = [
    "M Bee Jewelry — New website inquiry",
    "",
    ...fields.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    data.message,
    "",
    `Inquiry reference: ${submissionId}`,
  ].join("\n");

  try {
    const response = await fetch(RESEND_SEND_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableApiKey}`,
        "X-Connection-Api-Key": resendApiKey,
        "Idempotency-Key": `contact-inquiry/${submissionId}`,
      },
      body: JSON.stringify({
        from: INQUIRY_FROM,
        to: INQUIRY_RECIPIENT,
        reply_to: data.email,
        subject: `New website inquiry from ${fullName}`,
        html,
        text,
      }),
    });

    if (!response.ok) {
      return {
        sent: false,
        reason: "provider_error",
        status: response.status,
        detail: await response.text(),
      };
    }

    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      reason: "request_failed",
      detail: error instanceof Error ? error.message : "Unknown request error",
    };
  }
}
