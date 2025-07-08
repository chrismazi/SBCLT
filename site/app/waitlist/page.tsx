"use client";
import { WaitlistWrapper } from "@/components/box";
import { InputForm } from "@/components/waitlist-form";
import { useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

  // Client-side handler for form submission
  const handleFormAction = useCallback(async (data: FormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const email = data.get("email");
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return { success: false as const, error: "Please enter a valid email address." };
    }
    return { success: true as const };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="absolute top-8 left-1/2 -translate-x-1/2">
        <div className="flex rounded-full bg-gray-900 p-1 shadow-lg">
          <Link href="/waitlist" legacyBehavior>
            <a className={`px-5 py-2 rounded-full font-medium transition-colors duration-200 ${pathname === "/waitlist" ? "bg-gray-800 text-white" : "text-gray-400"}`}>Waitlist</a>
          </Link>
          <Link href="/waitlist/manifesto" legacyBehavior>
            <a className={`px-5 py-2 rounded-full font-medium transition-colors duration-200 ${pathname === "/waitlist/manifesto" ? "bg-gray-800 text-white" : "text-gray-400"}`}>Manifesto</a>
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
  );
} 