import React from 'react'
import { motion } from 'framer-motion'
import { AlertOctagon, CornerDownLeft, Terminal } from 'lucide-react'

interface NotFoundProps {
  onReturn: () => void
}

export const NotFound: React.FC<NotFoundProps> = ({ onReturn }) => {
  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden">
      {/* Texture & Grids */}
      <div className="concrete-texture" />
      <div className="grid-lines absolute inset-0 opacity-20 pointer-events-none" />

      {/* Floating neon glows */}
      <div className="glow-blur-purple top-1/4 left-1/4" />
      <div className="glow-blur-cyan bottom-1/4 right-1/4" />

      {/* Content wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg glass-panel p-10 rounded-3xl border border-white/5 relative z-10 flex flex-col items-center"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-purple-500/5 opacity-40 rounded-3xl pointer-events-none" />

        {/* Alarm/Warning Icon */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(239,68,68,0.15)]"
        >
          <AlertOctagon className="text-red-400 w-8 h-8" />
        </motion.div>

        {/* Error Code */}
        <div className="font-mono text-red-400 font-bold text-xs uppercase tracking-widest mb-3">
          Error::Session_Out_Of_Bounds
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
          404 - Cluster Offline
        </h1>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm mb-8">
          The requested memory address or model node is unreachable. It may have been relocated, deleted, or never trained.
        </p>

        {/* Go back CTA */}
        <button
          onClick={onReturn}
          className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
        >
          <CornerDownLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>Return to main cluster</span>
        </button>
      </motion.div>

      {/* Interactive Terminal Mock Footer */}
      <div className="absolute bottom-6 font-mono text-[9px] text-gray-600 flex items-center gap-2">
        <Terminal size={10} />
        <span>SYS_STATUS_CODE::1044 // LATENCY::0ms // CONNECTION::STABLE</span>
      </div>
    </div>
  )
}
