import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Target, MapPin, Calendar, Award } from 'lucide-react'

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 bg-[#0d0d0d] overflow-hidden">
      {/* Background glow layers */}
      <div className="glow-blur-cyan top-1/4 left-1/10" />
      <div className="glow-blur-purple bottom-1/4 right-1/10" />

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Education Card */}
          <motion.div
            className="lg:col-span-6 flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Heading */}
            <div className="mb-6 flex flex-col items-start">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                Education
              </h2>
              <div className="h-0.5 w-12 bg-secondary rounded-full" />
            </div>

            {/* Academic glass card */}
            <motion.div
              whileHover={{
                y: -4,
                borderColor: 'rgba(6, 182, 212, 0.25)',
                boxShadow: '0 10px 30px rgba(6, 182, 212, 0.08)',
              }}
              className="glass-panel p-8 rounded-2xl border border-white/5 flex-grow flex flex-col text-left transition-all duration-300 relative group overflow-hidden"
            >
              {/* Inner glow */}
              <div className="absolute top-0 left-0 w-24 h-24 rounded-full filter blur-[35px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity bg-secondary" />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-secondary/20 transition-colors">
                  <GraduationCap className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-secondary">
                    Undergraduate Study
                  </span>
                  <h3 className="font-display text-xl font-bold text-white tracking-wide">
                    Bachelor of Technology
                  </h3>
                </div>
              </div>

              {/* Institution details */}
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-gray-200 font-display text-base sm:text-lg font-bold">
                    Vishnu Institute of Technology
                  </h4>
                  <span className="text-xs text-secondary font-medium tracking-wide block mt-1">
                    Electronic & Communication Engineering, B.Tech (3rd Year)
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-secondary/70" /> Aug. 2024 – May 2028
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-secondary/70" /> Bhimavaram, AP
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h4 className="text-gray-200 font-display text-base sm:text-lg font-bold">
                    Tirmula Junior College
                  </h4>
                  <span className="text-xs text-secondary font-medium tracking-wide block mt-1">
                    Intermediate (MPC)
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-secondary/70" /> July 2022 – May 2024
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-secondary/70" /> Bhimavaram, AP
                    </span>
                  </div>
                </div>
              </div>

              {/* Extras */}
              <div className="flex items-start gap-3 mt-6 border-t border-white/5 pt-4">
                <Award className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Focusing on core electronics systems, circuit engineering, signal processing, and applying AI/IoT technologies within practical hardware-software R&D systems.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Career Vision Card */}
          <motion.div
            className="lg:col-span-6 flex flex-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Heading */}
            <div className="mb-6 flex flex-col items-start">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                Career Goal
              </h2>
              <div className="h-0.5 w-12 bg-accent rounded-full" />
            </div>

            {/* Vision glass card */}
            <motion.div
              whileHover={{
                y: -4,
                borderColor: 'rgba(139, 92, 246, 0.25)',
                boxShadow: '0 10px 30px rgba(139, 92, 246, 0.08)',
              }}
              className="glass-panel p-8 rounded-2xl border border-white/5 flex-grow flex flex-col text-left transition-all duration-300 relative group overflow-hidden"
            >
              {/* Inner glow */}
              <div className="absolute top-0 left-0 w-24 h-24 rounded-full filter blur-[35px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity bg-accent" />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent/20 transition-colors">
                  <Target className="text-accent w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-accent">
                    The Horizon
                  </span>
                  <h3 className="font-display text-xl font-bold text-white tracking-wide">
                    My Vision
                  </h3>
                </div>
              </div>

              {/* Big vision quote */}
              <div className="relative mb-6">
                <span className="absolute -top-6 -left-3 text-6xl font-serif text-accent/15 select-none pointer-events-none">
                  “
                </span>
                <p className="text-gray-200 font-display text-base sm:text-lg leading-relaxed relative z-10 font-medium italic">
                  My goal is to become a professional AI Engineer by continuously learning, building innovative AI applications, and solving real-world problems through Artificial Intelligence.
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 mt-auto">
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  I believe every single project is an opportunity to improve my skills, failure is just feedback, 
                  and consistency is the key to moving one step closer to becoming a world-class AI system architect.
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
