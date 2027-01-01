import { NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/render";
import ContactEmailTemplate from "@/components/emails-templates/ContactEmailTemplate";
import getEnv from "@/utils/getEnv";
import { contactSchema, HONEYPOT_FIELD } from "@/lib/contact";
import { isRateLimited } from "@/lib/rateLimit";

const resend = new Resend(getEnv(process.env.RESEND_API_KEY, "RESEND_API_KEY"));
const recipientEmail = getEnv(process.env.RECIPIENT_EMAIL, "RECIPIENT_EMAIL");

/**
 * Handles contact form submissions.
 *
 * **Endpoint:** `POST /api/contact`
 *
 * **Request body:** JSON with `name`, `email`, and `message` fields. A filled honeypot field
 * gets a normal-looking success and nothing is sent.
 *
 * **Responses:**
 * - `200` — `{ message, data }` on successful email delivery.
 * - `400` — `{ error, issues }` when Zod validation fails.
 * - `429` — `{ error }` after too many messages from one address.
 * - `500` — `{ error }` when Resend or an unexpected error occurs.
 *
 * @param request - The incoming HTTP request with a JSON body.
 * @returns A NextResponse with the result or error details.
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json();
    if (body?.[HONEYPOT_FIELD]) {
      return NextResponse.json({ message: "Email sent successfully" });
    }

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    // Vercel sets this header itself, so the caller cannot choose it.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const { email, message } = parsed.data;
    const name = parsed.data.name.replace(/[\r\n]+/g, " ");

    const { data, error } = await resend.emails.send({
      from: "Website contact form <onboarding@resend.dev>",
      to: [recipientEmail],
      replyTo: email,
      subject: `New Contact Form Submission by ${name}, ${email}`,
      // Rendered here instead of passing `react`: Resend loads @react-email/render through a
      // dynamic import that doesn't resolve inside the Next server bundle ("Failed to render
      // React component").
      html: await render(ContactEmailTemplate({ name, email, message })),
    });

    if (error) {
      console.error("Resend error:", JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: error.message || "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: "Email sent successfully", data });
  } catch (error) {
    console.error("Error sending email:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
