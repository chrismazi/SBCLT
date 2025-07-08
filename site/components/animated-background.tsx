"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    const newParticles = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * windowSize.width,
      y: Math.random() * windowSize.height,
    }));
    setParticles(newParticles);
  }, [windowSize, isMounted]);

  // Morphing blob animation
  const blobVariants: any = {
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
        ease: [0.42, 0, 0.58, 1],
      },
    },
  };

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50" />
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
    </div>
  );
} 