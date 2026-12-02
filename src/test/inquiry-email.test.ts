import { afterEach, describe, expect, it, vi } from "vitest";
import { sendInquiryNotification } from "@/lib/inquiry-email.server";

const inquiry = {
  first: "Asha",
  last: "Silva",
  email: "asha@example.com",
  phone: "555-0100",
  interest: "Custom Jewelry",
  budget: "$5,000–$10,000",
  message: "I would like to discuss an anniversary ring.",
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Inquiry owner notifications", () => {
  it("does not attempt email delivery before notifications are activated", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("INQUIRY_NOTIFICATIONS_ENABLED", "false");
    vi.stubEnv("LOVABLE_API_KEY", "test-gateway-key");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");

    await expect(sendInquiryNotification("inquiry-123", inquiry)).resolves.toEqual({
      sent: false,
      reason: "disabled",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("uses the planned sender and Megan's fixed recipient with the visitor as reply-to", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: "email-123" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("INQUIRY_NOTIFICATIONS_ENABLED", "true");
    vi.stubEnv("LOVABLE_API_KEY", "test-gateway-key");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");

    await expect(sendInquiryNotification("inquiry-123", inquiry)).resolves.toEqual({ sent: true });

    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error("Expected one email request");
    const [url, request] = call;
    const body = JSON.parse(String(request?.body));
    expect(url).toBe("https://connector-gateway.lovable.dev/resend/emails");
    expect(request?.headers).toMatchObject({
      "Idempotency-Key": "contact-inquiry/inquiry-123",
      "X-Connection-Api-Key": "test-resend-key",
    });
    expect(body).toMatchObject({
      from: "M Bee Jewelry <website@notifications.mbeejewelry.com>",
      to: "MBeeJewelry@pm.me",
      reply_to: "asha@example.com",
      subject: "New website inquiry from Asha Silva",
    });
  });

  it("escapes visitor HTML instead of injecting it into the owner email", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("INQUIRY_NOTIFICATIONS_ENABLED", "true");
    vi.stubEnv("LOVABLE_API_KEY", "test-gateway-key");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");

    await sendInquiryNotification("inquiry-123", {
      ...inquiry,
      message: '<img src=x onerror="alert(1)">',
    });

    const request = fetchMock.mock.calls[0]?.[1];
    const body = JSON.parse(String(request?.body));
    expect(body.html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
    expect(body.html).not.toContain('<img src=x onerror="alert(1)">');
  });

  it("reports provider failures without treating a stored inquiry as unsent", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response("Domain is not verified", { status: 403 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("INQUIRY_NOTIFICATIONS_ENABLED", "true");
    vi.stubEnv("LOVABLE_API_KEY", "test-gateway-key");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");

    await expect(sendInquiryNotification("inquiry-123", inquiry)).resolves.toEqual({
      sent: false,
      reason: "provider_error",
      status: 403,
      detail: "Domain is not verified",
    });
  });
});
