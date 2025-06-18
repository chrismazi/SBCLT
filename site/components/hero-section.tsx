"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, Heart } from "lucide-react"
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 })
  const [isMounted, setIsMounted] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 100, damping: 10 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 10 })

  const particleXTransform = useTransform(mouseX, (x) => x * 0.02)
  const particleYTransform = useTransform(mouseY, (y) => y * 0.02)

  const badgeXTransform = useTransform(springX, (x) => (x - windowSize.width / 2) * 0.01)
  const badgeYTransform = useTransform(springY, (y) => (y - windowSize.height / 2) * 0.01)

  // Set mounted state
  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    // Set window size on client side only
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isMounted])

  useEffect(() => {
    if (!isMounted) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      setMousePosition({ x: clientX, y: clientY })
      mouseX.set(clientX)
      mouseY.set(clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY, isMounted])

  useEffect(() => {
    if (!isMounted) return

    // Generate floating particles only on client side
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * windowSize.width,
      y: Math.random() * windowSize.height,
    }))
    setParticles(newParticles)
  }, [windowSize, isMounted])

  const scrollToTranslation = () => {
    if (isMounted) {
      document.getElementById("translation-engine")?.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Don't render interactive elements until mounted
  if (!isMounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pattern-weave overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100/50 via-orange-100/30 to-red-100/50" />
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <Globe className="h-6 w-6 text-orange-600" />
              <span className="text-orange-800 font-medium">
                Sparse-Bayesian Cross-Lingual Transformer by Chris Mazimpaka
              </span>
              <Heart className="h-5 w-5 text-red-500" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <span>Bridging Language Gaps</span>
            <span className="block text-orange-600 font-serif italic">with AI</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Preserving the rich linguistic heritage of Africa through cutting-edge machine translation research.
            <span className="block mt-2 text-orange-700 font-medium">
              Empowering communities, one translation at a time.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              onClick={scrollToTranslation}
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg rounded-full shadow-lg"
            >
              Try It Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-orange-300 text-orange-700 hover:bg-orange-50 px-8 py-4 text-lg rounded-full"
            >
              Explore Research
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { value: "Kinyarwanda", label: "African Languages" },
              { value: "94.2%", label: "Translation Accuracy" },
              { value: "50K+", label: "Community Translations" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Morphing blob animation
  const blobVariants = {
    animate: {
      d: [
        "M60,60 C60,20 20,20 20,60 C20,100 60,100 60,60 Z",
        "M80,40 C100,20 120,40 100,60 C80,80 60,60 60,40 C60,20 80,20 80,40 Z",
        "M40,80 C20,100 40,120 60,100 C80,80 100,60 80,40 C60,20 40,40 40,80 Z",
        "M60,60 C60,20 20,20 20,60 C20,100 60,100 60,60 Z",
      ],
      transition: {
        duration: 8,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pattern-weave overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100/50 via-orange-100/30 to-red-100/50" />

      {/* Floating Particles with Magnetic Effect */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 bg-orange-400/30 rounded-full"
            initial={{ x: particle.x, y: particle.y, scale: 0 }}
            animate={{
              x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 50,
              y: particle.y + Math.cos(Date.now() * 0.001 + particle.id) * 30,
              scale: [0, 1, 0.5, 1],
            }}
            transition={{
              duration: 10 + particle.id,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              x: particleXTransform.get() + particle.x,
              y: particleYTransform.get() + particle.y,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Morphing Background Blob */}
      <motion.div className="absolute top-20 right-20 opacity-10">
        <svg width="200" height="200" viewBox="0 0 120 120">
          <motion.path fill="url(#gradient)" variants={blobVariants} animate="animate" />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="relative max-w-6xl mx-auto text-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          {/* Magnetic Badge */}
          <motion.div
            className="flex items-center justify-center mb-6"
            style={{
              x: badgeXTransform,
              y: badgeYTransform,
            }}
          >
            <motion.div
              className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                background: "rgba(255,255,255,0.95)",
              }}
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
            >
              <motion.div
                animate={{
                  rotate: isHovered ? 360 : 0,
                  scale: isHovered ? 1.2 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <Globe className="h-6 w-6 text-orange-600" />
              </motion.div>
              <motion.span
                className="text-orange-800 font-medium"
                animate={{
                  backgroundPosition: isHovered ? "200% 0" : "0% 0",
                }}
                style={{
                  background: "linear-gradient(90deg, #9a3412, #ea580c, #f97316, #9a3412)",
                  backgroundSize: "200% 100%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                transition={{ duration: 1.5 }}
              >
                Sparse-Bayesian Cross-Lingual Transformer by Chris Mazimpaka
              </motion.span>
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <Heart className="h-5 w-5 text-red-500" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Typewriter Effect Title */}
          <motion.h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
              Bridging Language Gaps
            </motion.span>
            <motion.span
              className="block text-orange-600 font-serif italic"
              initial={{ opacity: 0, rotateX: -90 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ delay: 1.2, duration: 1, ease: "backOut" }}
            >
              with AI
            </motion.span>
          </motion.h1>

          {/* Staggered Text Animation */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
          >
            <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2, duration: 0.6 }}
              >
                Preserving the rich linguistic heritage of Africa through cutting-edge machine translation research.
              </motion.span>
              <motion.span
                className="block mt-2 text-orange-700 font-medium"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.5, duration: 0.6, ease: "backOut" }}
              >
                Empowering communities, one translation at a time.
              </motion.span>
            </p>
          </motion.div>

          {/* Liquid Button Animation */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
          >
            <motion.div
              whileHover={{
                scale: 1.05,
                filter: "drop-shadow(0 10px 20px rgba(234, 88, 12, 0.3))",
              }}
              whileTap={{
                scale: 0.95,
                rotate: [0, -1, 1, 0],
              }}
            >
              <Button
                onClick={scrollToTranslation}
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">Try It Now</span>
                <motion.div
                  className="relative z-10 ml-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.05,
                borderColor: "#ea580c",
                backgroundColor: "rgba(254, 215, 170, 0.1)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="border-orange-300 text-orange-700 hover:bg-orange-50 px-8 py-4 text-lg rounded-full"
              >
                Explore Research
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating Stats with Physics */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5, duration: 1 }}
          >
            {[
              { value: "Kinyarwanda", label: "African Languages", delay: 0 },
              { value: "94.2%", label: "Translation Accuracy", delay: 0.2 },
              { value: "50K+", label: "Community Translations", delay: 0.4 },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 50, rotateY: -90 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{
                  delay: 3.5 + stat.delay,
                  duration: 0.8,
                  ease: "backOut",
                }}
                whileHover={{
                  y: -10,
                  scale: 1.1,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <motion.div
                  className="text-3xl font-bold text-orange-600 mb-2"
                  animate={{
                    textShadow: [
                      "0 0 0px rgba(234, 88, 12, 0)",
                      "0 0 10px rgba(234, 88, 12, 0.5)",
                      "0 0 0px rgba(234, 88, 12, 0)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: index * 0.5,
                  }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-1/4 left-10 w-8 h-8 border-2 border-orange-400/30"
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-10 w-6 h-6 bg-orange-400/20 rounded-full"
        animate={{
          y: [0, -30, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </section>
  )
}
