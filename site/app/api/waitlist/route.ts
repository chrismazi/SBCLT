import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const data = await request.json();
  const email = data.email;
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ success: false, error: "Invalid email." }, { status: 400 });
  }

  // Send email to you
  try {
    await resend.emails.send({
      from: "Waitlist <onboarding@resend.dev>",
      to: "chrismazimpaka7@gmail.com",
      subject: "New Waitlist Signup",
      text: `New waitlist signup: ${email}`,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to send email." }, { status: 500 });
  }
} 