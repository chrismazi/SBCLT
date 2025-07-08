"use client";
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function UnlockContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"checking" | "granted" | "invalid">("checking");

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) {
      setStatus("invalid");
      return;
    }
    fetch(`/api/validate-unlock-token?token=${token}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          document.cookie = "hasAccess=true; path=/; max-age=" + 60 * 60 * 24 * 30;
          setStatus("granted");
          setTimeout(() => {
            router.replace("/");
          }, 1500);
        } else {
          setStatus("invalid");
        }
      })
      .catch(() => setStatus("invalid"));
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="p-8 rounded-2xl shadow bg-white text-center">
        {status === "checking" && <><h1 className="text-2xl font-bold text-gray-900 mb-2">Checking token...</h1></>}
        {status === "granted" && <><h1 className="text-2xl font-bold text-gray-900 mb-2">Access Granted</h1><p className="text-gray-700 mb-4">You have been approved! Redirecting you to the main site...</p><div className="text-green-600 font-semibold">✔️</div></>}
        {status === "invalid" && <><h1 className="text-2xl font-bold text-red-700 mb-2">Invalid or Used Link</h1><p className="text-gray-700">This unlock link is invalid or has already been used.</p></>}
      </div>
    </div>
  );
}

export default function UnlockPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UnlockContent />
    </Suspense>
  );
} 