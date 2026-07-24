import React from 'react'
import { motion } from 'framer-motion'

export const HeroGraphic: React.FC = () => {
  return (
    <div className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] lg:h-[500px] flex items-center justify-center">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary/15 rounded-full filter blur-[50px] animate-pulse-glow" />
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/15 rounded-full filter blur-[40px] animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Main Interactive SVG */}
      <svg
        className="w-full h-full max-w-[450px]"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Neon Glow Filters */}
        <defs>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Orbiting Ring 1 (Outer) */}
        <motion.circle
          cx="250"
          cy="250"
          r="190"
          stroke="rgba(6, 182, 212, 0.1)"
          strokeWidth="1.5"
          strokeDasharray="10 30"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        />

        {/* Orbiting Ring 2 (Middle) */}
        <motion.circle
          cx="250"
          cy="250"
          r="150"
          stroke="rgba(139, 92, 246, 0.2)"
          strokeWidth="2"
          strokeDasharray="40 20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />

        {/* Orbiting Ring 3 (Inner Tech Ring) */}
        <motion.circle
          cx="250"
          cy="250"
          r="100"
          stroke="rgba(6, 182, 212, 0.3)"
          strokeWidth="1"
          strokeDasharray="100 10 30 10"
          filter="url(#glow-cyan)"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />

        {/* Circuit / Neural Connections (Paths) */}
        {/* Path 1: Center to top-left */}
        <motion.path
          d="M 250 250 L 150 150 L 80 150"
          stroke="rgba(6, 182, 212, 0.25)"
          strokeWidth="1.5"
          strokeDasharray="10 150"
          animate={{ strokeDashoffset: [-160, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
        <path d="M 250 250 L 150 150 L 80 150" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

        {/* Path 2: Center to top-right */}
        <motion.path
          d="M 250 250 L 320 180 L 400 180"
          stroke="rgba(139, 92, 246, 0.25)"
          strokeWidth="1.5"
          strokeDasharray="10 150"
          animate={{ strokeDashoffset: [0, 160] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />
        <path d="M 250 250 L 320 180 L 400 180" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

        {/* Path 3: Center to bottom-left */}
        <motion.path
          d="M 250 250 L 200 350 L 120 350"
          stroke="rgba(6, 182, 212, 0.25)"
          strokeWidth="1.5"
          strokeDasharray="10 150"
          animate={{ strokeDashoffset: [-160, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        />
        <path d="M 250 250 L 200 350 L 120 350" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

        {/* Path 4: Center to bottom-right */}
        <motion.path
          d="M 250 250 L 350 320 L 420 320"
          stroke="rgba(139, 92, 246, 0.25)"
          strokeWidth="1.5"
          strokeDasharray="10 150"
          animate={{ strokeDashoffset: [0, 160] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        />
        <path d="M 250 250 L 350 320 L 420 320" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

        {/* Node Points / Neural network points */}
        <circle cx="80" cy="150" r="4" fill="#06B6D4" filter="url(#glow-cyan)" />
        <circle cx="400" cy="180" r="4" fill="#8B5CF6" filter="url(#glow-purple)" />
        <circle cx="120" cy="350" r="4" fill="#06B6D4" filter="url(#glow-cyan)" />
        <circle cx="420" cy="320" r="4" fill="#8B5CF6" filter="url(#glow-purple)" />

        {/* Central Glowing Core (AI Agent Core) */}
        <motion.circle
          cx="250"
          cy="250"
          r="45"
          fill="rgba(18, 18, 18, 0.9)"
          stroke="url(#coreGradient)"
          strokeWidth="3"
          filter="url(#glow-cyan)"
          animate={{
            strokeWidth: [3, 5, 3],
            scale: [1, 1.03, 1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* CPU/Brain Symbol inside Core (Lines & Central Rect) */}
        <rect x="238" y="238" width="24" height="24" rx="4" fill="rgba(6, 182, 212, 0.1)" stroke="#06B6D4" strokeWidth="1.5" />
        <path d="M 244 238 L 244 234 M 250 238 L 250 234 M 256 238 L 256 234" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 244 262 L 244 266 M 250 262 L 250 266 M 256 262 L 256 266" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 238 244 L 234 244 M 238 250 L 234 250 M 238 256 L 234 256" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 262 244 L 266 244 M 262 250 L 266 250 M 262 256 L 266 256" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />

        {/* Gradients */}
        <defs>
          <linearGradient id="coreGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating Elements (Python logo, AI symbols) positioned around the canvas */}
      {/* Floating Python Logo */}
      <motion.div
        className="absolute top-[18%] left-[20%] w-14 h-14 glass-panel rounded-xl flex items-center justify-center p-2.5 z-20 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.15)] border-secondary/20"
        animate={{
          y: [0, -12, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Styled Python SVG */}
        <svg viewBox="0 0 110 110" fill="none" className="w-full h-full">
          <path
            d="M51.8 11.2C36.8 11.2 38.3 17.7 38.3 22.8v9h27.4V36H27.4C12.4 36 11 48.7 11 58.8c0 10.1 12 11 20.6 11H38v-7.7c0-6.8 5.7-12.8 12.8-12.8h27.4c6.8 0 12.8-6 12.8-12.8V22.8c0-6.8-6-11.6-21.2-11.6H51.8z"
            fill="#3B82F6"
          />
          <path
            d="M58.2 98.8C73.2 98.8 71.7 92.3 71.7 87.2v-9H44.3V74h38.3c15 0 16.4-12.7 16.4-22.8 0-10.1-12-11-20.6-11H72v7.7c0 6.8-5.7 12.8-12.8 12.8H31.8C25 60.7 19 66.7 19 73.5v13.7c0 6.8 6 11.6 21.2 11.6h18z"
            fill="#06B6D4"
          />
          <circle cx="29" cy="22" r="3" fill="#fff" />
          <circle cx="81" cy="88" r="3" fill="#fff" />
        </svg>
      </motion.div>

      {/* Floating LLM Badge */}
      <motion.div
        className="absolute top-[24%] right-[16%] glass-panel rounded-xl px-3 py-1.5 flex items-center justify-center gap-1.5 z-20 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.15)] border-accent/20"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-accent">LLMs</span>
      </motion.div>

      {/* Floating AI Agent Badge */}
      <motion.div
        className="absolute bottom-[26%] left-[16%] glass-panel rounded-xl px-3 py-1.5 flex items-center justify-center gap-1.5 z-20 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.15)] border-secondary/20"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-secondary">Agents</span>
      </motion.div>

      {/* Floating Neural Net Icon */}
      <motion.div
        className="absolute bottom-[20%] right-[20%] w-12 h-12 glass-panel rounded-xl flex items-center justify-center p-2 z-20 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.15)] border-accent/20"
        animate={{
          y: [0, 8, 0],
          rotate: [0, -4, 4, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      >
        {/* Simple neural network SVG icon */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-accent">
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="12" r="2.5" />
          <circle cx="19" cy="12" r="2.5" />
          <circle cx="12" cy="19" r="2.5" />
          <line x1="12" y1="7.5" x2="12" y2="16.5" />
          <line x1="7.2" y1="10.8" x2="16.8" y2="13.2" />
          <line x1="7.2" y1="13.2" x2="16.8" y2="10.8" />
        </svg>
      </motion.div>
    </div>
  )
}
