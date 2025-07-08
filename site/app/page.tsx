import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import TranslationPlatform from "@/components/translation-platform";

export default async function Home() {
  const cookieStore = await cookies();
  const hasAccess = cookieStore.get("hasAccess");
  if (!hasAccess) {
    redirect("/waitlist");
  }
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <TranslationPlatform />
    </main>
  );
}
