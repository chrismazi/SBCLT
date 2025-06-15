"use client"

import { motion } from "framer-motion"
import HeroSection from "./hero-section"
import TranslationEngine from "./translation-engine"
import ModelIntelligence from "./model-intelligence"
import LiveMetrics from "./live-metrics"
import CommunityPreview from "./community-preview"
import LanguageLearning from "./language-learning"
import Footer from "./footer"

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
