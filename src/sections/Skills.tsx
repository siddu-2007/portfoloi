import React from 'react'
import { motion } from 'framer-motion'
import { 
  Cpu, 
  BrainCircuit, 
  Terminal, 
  MessageSquareCode, 
  LineChart, 
  Network, 
  Zap, 
  Eye, 
  Link2, 
  Box, 
  Cloud,
  FileCode2
} from 'lucide-react'

interface Skill {
  name: string
  icon: React.ReactNode
  description: string
  glowColor: string
}

const currentSkills: Skill[] = [
  {
    name: 'Python (Basics)',
    icon: <Terminal className="w-5 h-5 text-secondary" />,
    description: 'Core foundation language. Writing scripts, automation, and core logic.',
    glowColor: 'rgba(6, 182, 212, 0.2)',
  },
  {
    name: 'HTML & CSS',
    icon: <MessageSquareCode className="w-5 h-5 text-[#8B5CF6]" />,
    description: 'Structuring and styling responsive, premium user interfaces.',
    glowColor: 'rgba(139, 92, 246, 0.2)',
  },
  {
    name: 'IoT & ESP32 Telemetry',
    icon: <Cpu className="w-5 h-5 text-primary" />,
    description: 'Designing real-time environmental nodes, Blynk metrics, and microcontrollers.',
    glowColor: 'rgba(59, 130, 246, 0.2)',
  },
  {
    name: 'AI & ML Models',
    icon: <BrainCircuit className="w-5 h-5 text-secondary" />,
    description: 'Predicting outputs using XGBoost, Random Forest, and recurrent LSTM networks.',
    glowColor: 'rgba(6, 182, 212, 0.2)',
  },
  {
    name: 'Git & GitHub',
    icon: (
      <svg className="w-5 h-5 text-[#8B5CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
    description: 'Collaborative code hosting, pull request workflows, and deployment pipelines.',
    glowColor: 'rgba(139, 92, 246, 0.2)',
  },
  {
    name: 'Antigravity Platform',
    icon: <Terminal className="w-5 h-5 text-primary" />,
    description: 'Leveraging next-generation agentic AI systems for software engineering.',
    glowColor: 'rgba(59, 130, 246, 0.2)',
  },
]

const futureSkills: Skill[] = [
  {
    name: 'Machine Learning',
    icon: <LineChart className="w-5 h-5 text-gray-400 group-hover:text-secondary transition-colors" />,
    description: 'Supervised/unsupervised models, predictive analytics, regression, clustering.',
    glowColor: 'rgba(6, 182, 212, 0.15)',
  },
  {
    name: 'Deep Learning',
    icon: <Network className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />,
    description: 'Neural net architectures, backpropagation, and multi-layer feature extraction.',
    glowColor: 'rgba(139, 92, 246, 0.15)',
  },
  {
    name: 'FastAPI',
    icon: <Zap className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />,
    description: 'Asynchronous Python web framework for building blazing fast AI backends.',
    glowColor: 'rgba(59, 130, 246, 0.15)',
  },
  {
    name: 'LangChain & Agents',
    icon: <Link2 className="w-5 h-5 text-gray-400 group-hover:text-secondary transition-colors" />,
    description: 'Chaining LLM calls, managing conversation state, and orchestration.',
    glowColor: 'rgba(6, 182, 212, 0.15)',
  },
  {
    name: 'Computer Vision',
    icon: <Eye className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />,
    description: 'Object detection, segmentation, and image transformations (OpenCV).',
    glowColor: 'rgba(139, 92, 246, 0.15)',
  },
  {
    name: 'Docker',
    icon: <Box className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />,
    description: 'Creating isolated microservice environments to streamline code shipping.',
    glowColor: 'rgba(59, 130, 246, 0.15)',
  },
  {
    name: 'Cloud & MLOps',
    icon: <Cloud className="w-5 h-5 text-gray-400 group-hover:text-secondary transition-colors" />,
    description: 'Hosting apps in AWS/GCP, scaling, versioning, and tracking metrics.',
    glowColor: 'rgba(6, 182, 212, 0.15)',
  },
  {
    name: 'Frameworks (PyTorch/TF)',
    icon: <FileCode2 className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />,
    description: 'Building, training, and adjusting model weights and tensor matrices.',
    glowColor: 'rgba(139, 92, 246, 0.15)',
  },
]

export const Skills: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  return (
    <section id="skills" className="relative py-24 bg-[#0d0d0d] overflow-hidden">
      {/* Background glow layers */}
      <div className="glow-blur-cyan bottom-1/4 left-1/10" />
      <div className="glow-blur-purple top-1/4 right-1/10" />

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Technical <span className="text-secondary">Skills</span>
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-4 text-sm sm:text-base">
            Exploring the boundary of artificial intelligence. Highlighting my current engineering abilities and future technologies.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </div>

        {/* Dual Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Panel: Current Skills */}
          <div className="lg:col-span-6 flex flex-col">
            <h3 className="font-display text-xl font-bold text-white mb-8 flex items-center gap-2 border-b border-white/5 pb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_8px_#06B6D4]" />
              Current Toolkit
            </h3>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              {currentSkills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{
                    y: -4,
                    borderColor: 'rgba(6, 182, 212, 0.3)',
                    boxShadow: `0 8px 24px ${skill.glowColor}`,
                  }}
                  className="p-5 glass-panel rounded-xl border border-white/5 flex flex-col text-left transition-all duration-300 relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-16 h-16 rounded-full filter blur-[25px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity bg-secondary" />
                  
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-secondary/20 transition-colors">
                      {skill.icon}
                    </div>
                    <span className="font-display text-sm sm:text-base font-bold text-white tracking-wide">
                      {skill.name}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Panel: Future Skills */}
          <div className="lg:col-span-6 flex flex-col">
            <h3 className="font-display text-xl font-bold text-white mb-8 flex items-center gap-2 border-b border-white/5 pb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_#8B5CF6]" />
              Future Horizons
            </h3>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              {futureSkills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{
                    y: -4,
                    borderColor: 'rgba(139, 92, 246, 0.3)',
                    boxShadow: `0 8px 24px ${skill.glowColor}`,
                  }}
                  className="p-5 glass-panel rounded-xl border border-white/5 border-dashed flex flex-col text-left transition-all duration-300 relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-16 h-16 rounded-full filter blur-[25px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity bg-accent" />
                  
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent/20 transition-colors">
                      {skill.icon}
                    </div>
                    <span className="font-display text-sm sm:text-base font-bold text-gray-300 group-hover:text-white tracking-wide transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  
                  <p className="text-gray-500 group-hover:text-gray-400 transition-colors text-xs sm:text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
