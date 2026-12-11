import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  const data = await request.json();
  const email = data.email;
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ success: false, error: "Invalid email." }, { status: 400 });
  }

  // Send email to you
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ success: false, error: "Waitlist requests are temporarily unavailable." }, { status: 503 });
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Waitlist <onboarding@resend.dev>",
      to: "chrismazimpaka7@gmail.com",
      subject: "New Waitlist Signup",
      text: `New waitlist signup: ${email}`,
    });
    if (error) throw new Error("Email service rejected the request");
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to send email." }, { status: 500 });
  }
}
