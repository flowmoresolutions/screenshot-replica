import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const inquirySchema = z.object({
  first: z.string().trim().min(1, "Please enter your first name.").max(100),
  last: z.string().trim().min(1, "Please enter your last name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40).optional().default(""),
  interest: z.string().trim().min(1, "Please select your jewelry interest.").max(60),
  budget: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().min(1, "Please share a short message.").max(3000),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      first_name: data.first,
      last_name: data.last,
      email: data.email,
      phone: data.phone || null,
      interest: data.interest,
      budget: data.budget || null,
      message: data.message,
    });
    if (error) {
      console.error("Inquiry insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
