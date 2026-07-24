import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Circle, BrainCircuit, Rocket, Flame, Library } from 'lucide-react'

interface TimelineItem {
  phase: string
  title: string
  status: 'completed' | 'upcoming'
  icon: React.ReactNode
  items: string[]
  description: string
}

const timelineData: TimelineItem[] = [
  {
    phase: 'Phase 1',
    title: 'Academic Foundations',
    status: 'completed',
    icon: <Library className="text-secondary w-5 h-5" />,
    description: 'Starting with core system sciences, mathematics, physics, and computational basics.',
    items: [
      'Completed Intermediate MPC at Tirmula Junior College (2022 - 2024)',
      'Started B.Tech in Electronic Communication Engineering at Vishnu Institute (Aug. 2024)',
      'Learned Python programming, scripting basics, and hardware-software architectures',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'R&D Team & IoT Development',
    status: 'completed',
    icon: <BrainCircuit className="text-secondary w-5 h-5" />,
    description: 'Applying hardware-software logic to design real-time monitoring and environmental nodes.',
    items: [
      'Joined ECE VIT Department as a Research & Development Team Member (2025)',
      'Built ESP32 environmental carbon footprint monitors with Blynk/Telegram alerts',
      'Applied cloud logging, sensor integration, and data telemetry to prototypes',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'AI Models & Agent Systems',
    status: 'completed',
    icon: <Flame className="text-secondary w-5 h-5" />,
    description: 'Moving into predictive analytics, generative AI modeling, and API orchestrations.',
    items: [
      'Shrimp Shield: Built early warning shrimp disease predictions (XGBoost, Random Forest, LSTM)',
      'Mars AI Agent: Designed Gemini-powered natural language desktop assistant with FastAPI',
      'AI Movie Recommender: Built personalized suggestion engine with React & TMDB API',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Deep Learning & Vision systems',
    status: 'upcoming',
    icon: <Rocket className="text-[#8B5CF6] w-5 h-5" />,
    description: 'Transitioning to training multi-layered neural networks and visual algorithms.',
    items: [
      'Deep Learning (gradient descent, neural networks, PyTorch/TensorFlow)',
      'Computer Vision (object detection, image parsing with OpenCV)',
      'Natural Language Processing (tokenizers, transformers, embeddings)',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Agent Orchestration & MLOps',
    status: 'upcoming',
    icon: <Circle className="text-[#8B5CF6] w-5 h-5" />,
    description: 'Structuring robust agent pipelines and shipping them inside containerized clouds.',
    items: [
      'LangChain & Vector Databases (RAG pipelines for document search)',
      'Docker containerization to scale microservices',
      'MLOps (model versioning, tracking, and cloud deployment in AWS/GCP)',
    ],
  },
]

export const LearningJourney: React.FC = () => {
  return (
    <section id="learning-journey" className="relative py-24 bg-[#111111] overflow-hidden">
      {/* Background neon glows */}
      <div className="glow-blur-cyan top-1/10 left-1/5" />
      <div className="glow-blur-purple bottom-1/10 right-1/5" />

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Learning <span className="text-secondary">Journey</span>
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-4 text-sm sm:text-base">
            A comprehensive, structured roadmap tracking my progression from core engineering concepts to complex, scalable AI systems.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-white/10 -translate-x-1/2 hidden md:block" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((phase, idx) => {
              const isEven = idx % 2 === 0
              const isCompleted = phase.status === 'completed'

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 hidden md:block">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-[0_0_15px_rgba(0,0,0,0.5)] ${
                        isCompleted
                          ? 'bg-background-dark border-secondary text-secondary shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                          : 'bg-background-dark border-white/10 text-gray-500'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-4 h-4" />}
                    </motion.div>
                  </div>

                  {/* Left/Right Card Container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      whileHover={{
                        y: -4,
                        borderColor: isCompleted ? 'rgba(6, 182, 212, 0.25)' : 'rgba(139, 92, 246, 0.25)',
                        boxShadow: isCompleted
                          ? '0 10px 30px rgba(6, 182, 212, 0.08)'
                          : '0 10px 30px rgba(139, 92, 246, 0.05)',
                      }}
                      className="glass-panel p-6 rounded-2xl border border-white/5 relative group transition-all duration-300"
                    >
                      {/* Sub-glow */}
                      <div
                        className={`absolute top-0 left-0 w-24 h-24 rounded-full filter blur-[35px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity duration-300 ${
                          isCompleted ? 'bg-secondary' : 'bg-accent'
                        }`}
                      />

                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                            {phase.icon}
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                              {phase.phase}
                            </span>
                            <h3 className="font-display text-lg font-bold text-white tracking-wide">
                              {phase.title}
                            </h3>
                          </div>
                        </div>
                        
                        {/* Status pill */}
                        <span
                          className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${
                            isCompleted
                              ? 'bg-secondary/10 border-secondary/30 text-secondary'
                              : 'bg-white/5 border-white/10 text-gray-500'
                          }`}
                        >
                          {phase.status}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-400 text-xs sm:text-sm mb-4 leading-relaxed">
                        {phase.description}
                      </p>

                      {/* Checkboxes / Steps */}
                      <ul className="space-y-2">
                        {phase.items.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                            <span className={`mt-1 flex-shrink-0 ${isCompleted ? 'text-secondary' : 'text-gray-600'}`}>
                              {isCompleted ? (
                                <CheckCircle2 className="w-3.5 h-3.5 fill-secondary/10" />
                              ) : (
                                <Circle className="w-3 h-3" />
                              )}
                            </span>
                            <span className={isCompleted ? 'text-gray-200 font-medium' : 'text-gray-500'}>
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
