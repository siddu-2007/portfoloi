import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cpu } from 'lucide-react'

interface LoadingScreenProps {
  onComplete: () => void
}

const loadingTexts = [
  'INITIALIZING SYSTEM ARCHITECTURE...',
  'CALIBRATING WEIGHT MATRICES...',
  'SPAWNING AGENTIC WORKERS...',
  'PARSING PIPELINE UTILITIES...',
  'ESTABLISHING NEURAL LINK...',
  'SYSTEM READY.',
]

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState(loadingTexts[0])

  useEffect(() => {
    // Increment progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        
        // Random increments for a more organic feel
        const increment = Math.floor(Math.random() * 8) + 4
        const next = Math.min(prev + increment, 100)
        
        // Update status text based on progress brackets
        const index = Math.min(Math.floor((next / 100) * loadingTexts.length), loadingTexts.length - 1)
        setStatusText(loadingTexts[index])
        
        return next
      })
    }, 80)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete()
      }, 600) // Delay after 100% to let user see "SYSTEM READY."
      return () => clearTimeout(timeout)
    }
  }, [progress, onComplete])

  return (
    <div className="fixed inset-0 bg-[#080808] z-[9999] flex flex-col items-center justify-center p-6 select-none">
      {/* Matte cement texture overlay */}
      <div className="concrete-texture" />
      <div className="grid-lines absolute inset-0 opacity-20 pointer-events-none" />

      {/* Main Panel */}
      <div className="w-full max-w-md text-center z-10 flex flex-col items-center">
        {/* Glowing CPU/AI Core Icon */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
        >
          <Cpu className="text-secondary w-8 h-8" />
        </motion.div>

        {/* Brand Name */}
        <div className="font-display font-bold text-lg tracking-widest text-white mb-6 uppercase">
          Siddik<span className="text-secondary">.AI</span> Core
        </div>

        {/* Counter */}
        <div className="font-display text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          {progress.toString().padStart(3, '0')}%
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1 bg-white/5 border border-white/10 rounded-full overflow-hidden mb-4 relative max-w-xs">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_8px_#06B6D4]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        {/* Technical logs */}
        <div className="h-5 flex items-center justify-center">
          <span className="font-mono text-[10px] text-gray-500 tracking-wider">
            {statusText}
          </span>
        </div>
      </div>
    </div>
  )
}
