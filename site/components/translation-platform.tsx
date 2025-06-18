"use client"

import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import ModelIntelligence from "./model-intelligence"
import LiveMetrics from "./live-metrics"
import CommunityPreview from "./community-preview"
import LanguageLearning from "./language-learning"
import Footer from "./footer"

// Dynamically import components that use browser APIs
const HeroSection = dynamic(() => import("./hero-section"), {
  ssr: false,
  loading: () => (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    </section>
  ),
})

const TranslationEngine = dynamic(() => import("./translation-engine"), {
  ssr: false,
  loading: () => (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading Translation Engine...</p>
      </div>
    </section>
  ),
})

export default function TranslationPlatform() {
  return (
    <motion.div className="min-h-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
      <HeroSection />
      <TranslationEngine />
      <ModelIntelligence />
      <LiveMetrics />
      <CommunityPreview />
      <LanguageLearning />
      <Footer />
    </motion.div>
  )
}
