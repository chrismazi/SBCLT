"use client";
import { WaitlistWrapper } from "@/components/box";
import { InputForm } from "@/components/waitlist-form";
import { useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AnimatedBackground from "@/components/animated-background";

export default function WaitlistPage() {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/waitlist";
  const waitlist = {
    title: "Join the Waitlist",
    subtitle: "Sign up to get early access. We’ll notify you when you’re approved!",
    button: {
      idleCopy: "Join Waitlist",
      successCopy: "Added!",
      submittingCopy: "Joining...",
    },
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center">
      <AnimatedBackground />
      <div className="w-full flex flex-col items-center justify-center mt-24">
        <div className="mb-6 flex justify-center">
          <div className="flex rounded-full bg-white/80 border border-gray-200 shadow-md p-1">
            <Link href="/waitlist" legacyBehavior>
              <a className={`px-5 py-2 rounded-full font-medium transition-colors duration-200 ${pathname === "/waitlist" ? "bg-white text-gray-900 shadow" : "text-gray-500 hover:text-gray-700"}`}>Waitlist</a>
            </Link>
            <Link href="/waitlist/manifesto" legacyBehavior>
              <a className={`px-5 py-2 rounded-full font-medium transition-colors duration-200 ${pathname === "/waitlist/manifesto" ? "bg-white text-gray-900 shadow" : "text-gray-500 hover:text-gray-700"}`}>Manifesto</a>
            </Link>
          </div>
        </div>
        <WaitlistWrapper>
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-medium text-gray-900 whitespace-pre-wrap text-pretty">
              {waitlist.title}
            </h1>
            <div className="text-gray-700 text-pretty">
              {waitlist.subtitle}
            </div>
          </div>
          <div className="px-1 flex flex-col w-full self-stretch">
            <InputForm
              buttonCopy={{
                idle: waitlist.button.idleCopy,
                success: waitlist.button.successCopy,
                loading: waitlist.button.submittingCopy,
              }}
              placeholder="Enter your email"
              type="email"
              name="email"
              required
              formAction={async (formData) => {
                const email = formData.get("email");
                if (!email || typeof email !== "string" || !email.includes("@")) {
                  return { success: false as const, error: "Please enter a valid email address." };
                }
                try {
                  const res = await fetch("/api/waitlist", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email }),
                  });
                  const data = await res.json();
                  if (!res.ok || !data.success) {
                    return { success: false as const, error: String(data.error || "Submission failed") };
                  }
                  return { success: true as const };
                } catch (error) {
                  return { success: false as const, error: "There was an error while submitting the form" };
                }
              }}
            />
          </div>
        </WaitlistWrapper>
      </div>
    </div>
  );
} 