import { EmailParams, sendEmail } from "@/lib/utils/sendEmail";
import { NextResponse } from "next/server";

interface ContactRequestPayload extends EmailParams {
  captchaToken: string;
  toEmail?: string;
}

const VALID_HOSTNAMES = [
  process.env.PRODUCTION_HOSTNAME, // your custom domain
  process.env.VERCEL_URL, // auto-populated by Vercel
  "localhost", // local dev
];

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as ContactRequestPayload;
    const { captchaToken, toEmail, ...formData } = payload;

    console.log("Incoming POST to /api/contact");
    console.log("Payload received:", payload);

    if (!captchaToken) {
      console.log("No captcha token found in request");
      return NextResponse.json(
        { error: "Missing captcha token" },
        { status: 400 }
      );
    }

    const isHuman = await verifyTurnstileToken(captchaToken);
    if (!isHuman) {
      console.log("Captcha verification failed");
      return NextResponse.json(
        { error: "Captcha verification failed" },
        { status: 400 }
      );
    }

    // Proceed with email send
    console.log("Captcha verified, sending email...");
    await sendEmail({
      ...formData,
      to: toEmail ?? process.env.CONTACT_EMAIL,
    });

    console.log("Email sent successfully");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}

async function verifyTurnstileToken(token: string, ip?: string) {
  const secretKey = process.env.TURNSTILE_SECRET_KEY!;
  const formData = new URLSearchParams();
  formData.append("secret", secretKey);
  formData.append("response", token);
  if (ip) formData.append("remoteip", ip);

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!res.ok) {
      console.error("Turnstile verification HTTP error:", res.status);
      return false;
    }

    const data = await res.json();
    console.log("Turnstile verification result:", data);

    // Verify hostname matches expected
    const hostname = data.hostname.replace(/^www\./, ""); // remove leading "www."
    if (data.success && VALID_HOSTNAMES.includes(hostname)) {
      console.log("Captcha verified for hostname:", data.hostname);
      return true;
    }

    console.error(
      "Captcha verification failed due to hostname mismatch:",
      data.hostname
    );

    return false;
  } catch (error) {
    console.error("Turnstile verification failed:", error);
    return false;
  }
}
