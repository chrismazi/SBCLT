import type { Metadata } from "next"
import ResearchPage from "@/components/research-page"

export const metadata: Metadata = {
  title: "The research behind SBCLT | Sparse-Bayesian Cross-Lingual Transformer",
  description: "How SBCLT approaches English–Kinyarwanda translation: character-aware token representations, top-k sparse attention, and a PMI prior over token association.",
}

export default function Page() {
  return <ResearchPage />
}
