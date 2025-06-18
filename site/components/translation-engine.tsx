"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeftRight, Volume2, Copy, RotateCcw, Zap, Settings, AlertTriangle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type TranslationEngineProps = {}

interface TranslationResult {
  translatedText: string
  confidence: number
  source: string
  originalText: string
  fromLanguage: string
  toLanguage: string
  modelVersion: string
  usedFallback?: boolean
  primaryError?: string
}

export default function TranslationEngine() {
  const [sourceText, setSourceText] = useState("")
  const [targetText, setTargetText] = useState("")
  const [sourceLang, setSourceLang] = useState("en")
  const [targetLang, setTargetLang] = useState("rw")
  const [selectedModel, setSelectedModel] = useState("v1.2")
  const [isTranslating, setIsTranslating] = useState(false)
  const [confidence, setConfidence] = useState(0)
  const [typingText, setTypingText] = useState("")
  const [translationSource, setTranslationSource] = useState("")
  const [error, setError] = useState("")
  const [usedFallback, setUsedFallback] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "rw", name: "Kinyarwanda", flag: "🇷🇼" },
  ]

  const modelVersions = [
    { value: "v1.2", label: "SBCLT Model v1.2", description: "Latest version with enhanced accuracy" },
    { value: "v1.1", label: "SBCLT Model v1.1", description: "Improved contextual understanding" },
    { value: "v1.0", label: "SBCLT Model v1.0", description: "Base implementation" },
    { value: "specialized", label: "SBCLT Model (Specialized)", description: "Optimized for Kinyarwanda" },
  ]

  const sampleTranslations = {
    "Hello, how are you?": "Muraho, amakuru?",
    "Thank you very much": "Urakoze cyane",
    "Good morning": "Mwaramutse",
    "I love Rwanda": "Ndakunda u Rwanda",
    "Welcome to our country": "Murakaza neza mu gihugu cyacu",
  }

  // Set mounted state
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Typewriter effect for translation
  useEffect(() => {
    if (isTranslating) return

    if (targetText && targetText !== "Translating...") {
      setTypingText("")
      let i = 0
      const timer = setInterval(() => {
        if (i < targetText.length) {
          setTypingText(targetText.slice(0, i + 1))
          i++
        } else {
          clearInterval(timer)
        }
      }, 30)
      return () => clearInterval(timer)
    }
  }, [targetText, isTranslating])

  // API Translation function
  const translateText = async (text: string) => {
    if (!text.trim()) return

    setIsTranslating(true)
    setError("")
    setTargetText("")
    setTypingText("")
    setUsedFallback(false)

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text.trim(),
          from: sourceLang,
          to: targetLang,
          modelVersion: selectedModel,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: TranslationResult = await response.json()

      if (result.translatedText) {
        setTargetText(result.translatedText)
        setConfidence(result.confidence)
        setTranslationSource(result.source)
        setUsedFallback(result.usedFallback || false)

        if (result.usedFallback && result.primaryError) {
          setError(`Selected model failed: ${result.primaryError}. Used fallback.`)
        }
      } else {
        throw new Error("No translation received")
      }
    } catch (err) {
      console.error("Translation error:", err)
      setError("Translation failed. Please try again.")

      // Fallback to sample translations
      const fallback = sampleTranslations[text as keyof typeof sampleTranslations]
      if (fallback) {
        setTargetText(fallback)
        setConfidence(95)
        setTranslationSource("Local Fallback")
        setUsedFallback(true)
      } else {
        setTargetText(`[Translation unavailable for "${text}"]`)
        setConfidence(10)
        setTranslationSource("Error")
      }
    } finally {
      setIsTranslating(false)
    }
  }

  // Debounced translation
  useEffect(() => {
    if (!isMounted) return

    if (!sourceText.trim()) {
      setTargetText("")
      setTypingText("")
      setConfidence(0)
      setTranslationSource("")
      setError("")
      setUsedFallback(false)
      return
    }

    const timer = setTimeout(() => {
      translateText(sourceText)
    }, 1000) // Wait 1 second after user stops typing

    return () => clearTimeout(timer)
  }, [sourceText, sourceLang, targetLang, selectedModel, isMounted])

  const switchLanguages = () => {
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setSourceText(targetText)
    setTargetText("")
    setTypingText("")
    setConfidence(0)
    setTranslationSource("")
    setError("")
    setUsedFallback(false)
  }

  const clearAll = () => {
    setSourceText("")
    setTargetText("")
    setTypingText("")
    setConfidence(0)
    setTranslationSource("")
    setError("")
    setUsedFallback(false)
  }

  const copyToClipboard = async () => {
    if (targetText && isMounted) {
      try {
        await navigator.clipboard.writeText(targetText)
        // You could add a toast notification here
      } catch (err) {
        console.error("Failed to copy text: ", err)
      }
    }
  }

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100"
    if (score >= 60) return "text-yellow-600 bg-yellow-100"
    return "text-red-600 bg-red-100"
  }

  const getSourceColor = (source: string) => {
    if (source.includes("SBCLT") && !source.includes("Fallback")) return "text-orange-600 bg-orange-100"
    if (source.includes("Fallback")) return "text-blue-600 bg-blue-100"
    if (source.includes("Error")) return "text-gray-600 bg-gray-100"
    return "text-blue-600 bg-blue-100"
  }

  // Show loading state until mounted
  if (!isMounted) {
    return (
      <section id="translation-engine" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Translation Engine...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="translation-engine" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-5"
        style={{
          background:
            "radial-gradient(circle at 20% 80%, #f97316 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ea580c 0%, transparent 50%)",
        }}
        animate={{
          background: [
            "radial-gradient(circle at 20% 80%, #f97316 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ea580c 0%, transparent 50%)",
            "radial-gradient(circle at 80% 80%, #f97316 0%, transparent 50%), radial-gradient(circle at 20% 20%, #ea580c 0%, transparent 50%)",
            "radial-gradient(circle at 20% 80%, #f97316 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ea580c 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease: "backOut" }}
          >
            Interactive Translation Engine
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Experience real-time translation with confidence scoring and cultural context awareness
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-orange-50/30 relative overflow-hidden">
            <CardContent className="p-8 relative z-10">
              {/* Model Selection */}
              <motion.div
                className="mb-6 p-4 bg-orange-50/50 rounded-lg border border-orange-200"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Settings className="h-4 w-4 text-orange-600" />
                    <label className="text-sm font-medium text-gray-700">Model Version</label>
                  </div>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger className="w-64 bg-white border-orange-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {modelVersions.map((model) => (
                        <SelectItem key={model.value} value={model.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{model.label}</span>
                            <span className="text-xs text-gray-500">{model.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>

              {/* Language Selection */}
              <motion.div
                className="flex items-center justify-between mb-8"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <motion.div className="flex items-center space-x-4" whileHover={{ scale: 1.02 }}>
                  <Select value={sourceLang} onValueChange={setSourceLang}>
                    <SelectTrigger className="w-48 bg-white border-orange-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          <span className="flex items-center space-x-2">
                            <span>{lang.flag}</span>
                            <span>{lang.name}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </motion.div>

                <motion.div
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                  }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={switchLanguages}
                    className="border-orange-300 text-orange-600 hover:bg-orange-50 rounded-full"
                    disabled={isTranslating}
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </Button>
                </motion.div>

                <motion.div className="flex items-center space-x-4" whileHover={{ scale: 1.02 }}>
                  <Select value={targetLang} onValueChange={setTargetLang}>
                    <SelectTrigger className="w-48 bg-white border-orange-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          <span className="flex items-center space-x-2">
                            <span>{lang.flag}</span>
                            <span>{lang.name}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </motion.div>
              </motion.div>

              {/* Translation Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Source Text</label>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="ghost" size="sm" onClick={clearAll} disabled={isTranslating}>
                        <RotateCcw className="h-4 w-4 mr-1" />
                        Clear
                      </Button>
                    </motion.div>
                  </div>
                  <motion.div whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(249, 115, 22, 0.2)" }}>
                    <Textarea
                      value={sourceText}
                      onChange={(e) => setSourceText(e.target.value)}
                      placeholder="Enter text to translate..."
                      className="min-h-32 border-orange-200 focus:border-orange-400 focus:ring-orange-400"
                      disabled={isTranslating}
                    />
                  </motion.div>
                  <div className="flex items-center space-x-2">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="ghost" size="sm" disabled>
                        <Volume2 className="h-4 w-4 mr-1" />
                        Listen
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Translation</label>
                    <div className="flex items-center space-x-2">
                      <AnimatePresence>
                        {usedFallback && (
                          <motion.div
                            className="px-2 py-1 rounded-full text-xs font-medium text-yellow-600 bg-yellow-100"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                          >
                            <AlertTriangle className="h-3 w-3 inline mr-1" />
                            Fallback Used
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <AnimatePresence>
                        {translationSource && (
                          <motion.div
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getSourceColor(translationSource)}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                          >
                            {translationSource}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <AnimatePresence>
                        {confidence > 0 && (
                          <motion.div
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getConfidenceColor(confidence)}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                          >
                            <Zap className="h-3 w-3 inline mr-1" />
                            {confidence}% confidence
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <div className="relative">
                    <Textarea
                      value={isTranslating ? "Translating..." : typingText}
                      readOnly
                      className={`min-h-32 bg-orange-50/50 border-orange-200 ${error ? "border-red-300" : ""}`}
                    />
                    <AnimatePresence>
                      {isTranslating && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center bg-orange-50/80"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <motion.div className="flex space-x-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            {[0, 1, 2].map((i) => (
                              <motion.div
                                key={i}
                                className="w-3 h-3 bg-orange-600 rounded-full"
                                animate={{
                                  scale: [1, 1.5, 1],
                                  opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                  duration: 1,
                                  repeat: Number.POSITIVE_INFINITY,
                                  delay: i * 0.2,
                                }}
                              />
                            ))}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {error && (
                    <motion.div
                      className="text-red-600 text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {error}
                    </motion.div>
                  )}

                  <div className="flex items-center space-x-2">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="ghost" size="sm" disabled>
                        <Volume2 className="h-4 w-4 mr-1" />
                        Listen
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="ghost" size="sm" onClick={copyToClipboard} disabled={!targetText}>
                        <Copy className="h-4 w-4 mr-1" />
                        Copy
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Quick Examples with Stagger Animation */}
              <motion.div
                className="border-t border-orange-100 pt-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <p className="text-sm text-gray-600 mb-3">Try these examples:</p>
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.1,
                      },
                    },
                  }}
                >
                  {Object.keys(sampleTranslations).map((example, index) => (
                    <motion.div
                      key={example}
                      variants={{
                        hidden: { opacity: 0, y: 20, scale: 0.8 },
                        visible: { opacity: 1, y: 0, scale: 1 },
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                        boxShadow: "0 5px 15px rgba(249, 115, 22, 0.2)",
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSourceText(example)}
                        className="border-orange-200 text-orange-700 hover:bg-orange-50"
                        disabled={isTranslating}
                      >
                        {example}
                      </Button>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
