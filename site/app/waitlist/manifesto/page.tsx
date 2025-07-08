"use client";
import { WaitlistWrapper } from "@/components/box";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AnimatedBackground from "@/components/animated-background";
import { useEffect, useState } from "react";

export default function ManifestoPage() {
  const pathname = usePathname();
  // More visible animated background bubbles
  // Only show background on screens >= 640px (sm)
  const [showBg, setShowBg] = useState(true);
  useEffect(() => {
    const check = () => setShowBg(window.innerWidth >= 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center">
      {showBg ? <AnimatedBackground /> : (
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50" />
      )}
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
          <div className="space-y-4 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Manifesto</h1>
            <p className="text-gray-700 text-lg">
              This project is the culmination of my journey as final year student doing Mathematics, driven by curiosity, creativity, and a desire to make a real impact. I believe that technology should empower people, foster learning, and solve meaningful problems.
            </p>
            <p className="text-gray-700">
              My mission is to build a platform that showcases not only my technical skills, but also my commitment to collaboration, innovation, and ethical responsibility. Every line of code reflects my dedication to quality, user experience, and continuous improvement.
            </p>
            <p className="text-gray-700">
              Thank you for supporting my vision and being part of this milestone. Together we are shaping the future one project at a time.
            </p>
            <div className="mt-6 text-gray-500 text-sm">
              Prince Chris Mazimpaka<br />
              Final Year Project, 2025
            </div>
          </div>
        </WaitlistWrapper>
      </div>
    </div>
  );
} 