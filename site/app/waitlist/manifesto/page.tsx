import { WaitlistWrapper } from "@/components/box";
import Link from "next/link";

export default function ManifestoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="absolute top-8 left-1/2 -translate-x-1/2">
        <div className="flex rounded-full bg-gray-900 p-1 shadow-lg">
          <Link href="/waitlist" legacyBehavior>
            <a className={`px-5 py-2 rounded-full font-medium transition-colors duration-200 text-gray-400`}>Waitlist</a>
          </Link>
          <Link href="/waitlist/manifesto" legacyBehavior>
            <a className={`px-5 py-2 rounded-full font-medium transition-colors duration-200 bg-gray-800 text-white`}>Manifesto</a>
          </Link>
        </div>
      </div>
      <WaitlistWrapper>
        <div className="space-y-4 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900"> Manifesto</h1>
          <p className="text-gray-700 text-lg">
            This project is the culmination of my journey as final year student doing Mathematics, driven by curiosity, creativity, and a desire to make a real impact. I believe that technology should empower people, foster learning, and solve meaningful problems.
          </p>
          <p className="text-gray-700">
            My mission is to build a platform that showcases not only my technical skills, but also my commitment to collaboration, innovation, and ethical responsibility. Every line of code reflects my dedication to quality, user experience, and continuous improvement.
          </p>
          <p className="text-gray-700">
            Thank you for supporting my vision and being part of this milestone. Together, we are shaping the future one project at a time.
          </p>
          <div className="mt-6 text-gray-500 text-sm">
            Prince Chris Mazimpaka<br />
            Final Year Project, 2025
          </div>
        </div>
      </WaitlistWrapper>
    </div>
  );
} 