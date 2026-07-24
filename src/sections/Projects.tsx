import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Code2, Compass } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  tech: string[]
  category: 'ai' | 'agent' | 'python'
  githubUrl: string
  demoUrl: string
  status: 'completed' | 'upcoming'
  imageGradient: string
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'AI Movie Recommender',
    description:
      'Built an AI-powered movie recommendation system that suggests personalized movies based on user preferences. Integrated live movie data using the TMDB API and designed a modern responsive UI with intelligent filtering.',
    tech: ['Python', 'FastAPI', 'React', 'TMDB API'],
    category: 'ai',
    githubUrl: 'https://github.com/siddu-2007/ai-movie-',
    demoUrl: '#',
    status: 'completed',
    imageGradient: 'from-blue-600/30 to-cyan-500/20',
  },
  {
    id: 2,
    title: 'Mars AI Agent',
    description:
      'Developed an AI desktop assistant capable of understanding natural language and performing productivity tasks. Implemented an interactive chat interface with Gemini API integration and scalable backends.',
    tech: ['Python', 'FastAPI', 'Gemini API', 'React'],
    category: 'agent',
    githubUrl: 'https://github.com/siddu-2007/mars-ai-agent',
    demoUrl: '#',
    status: 'completed',
    imageGradient: 'from-purple-600/30 to-blue-500/20',
  },
  {
    id: 3,
    title: 'Shrimp Shield (AI Disease Prediction)',
    description:
      'Developed an AI-powered early warning system for predicting viral outbreaks in shrimp aquaculture. Implemented Random Forest, XGBoost, and LSTM models for accurate disease risk predictions.',
    tech: ['Python', 'Machine Learning', 'XGBoost', 'LSTM'],
    category: 'ai',
    githubUrl: '#',
    demoUrl: '#',
    status: 'completed',
    imageGradient: 'from-violet-600/30 to-pink-500/20',
  },
  {
    id: 4,
    title: 'IoT Carbon Footprint Monitor',
    description:
      'Built an ESP32-based IoT system for monitoring electrical energy consumption and estimating carbon emissions. Integrated air quality sensors, Blynk cloud logs, and Telegram notification alerts.',
    tech: ['ESP32', 'IoT Sensors', 'Blynk', 'Telegram API'],
    category: 'python',
    githubUrl: '#',
    demoUrl: '#',
    status: 'completed',
    imageGradient: 'from-cyan-600/30 to-emerald-500/20',
  },
]

type FilterCategory = 'all' | 'ai' | 'agent' | 'python'

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>('all')

  const filteredProjects = projectsData.filter(
    (p) => filter === 'all' || p.category === filter
  )

  const handleLinkClick = (e: React.MouseEvent, url: string) => {
    if (url === '#') {
      e.preventDefault()
      alert('This is a placeholder link. The live project will be deployed soon!')
    }
  }

  return (
    <section id="projects" className="relative py-24 bg-[#111111] overflow-hidden">
      {/* Glow overlays */}
      <div className="glow-blur-purple top-1/4 left-1/10" />
      <div className="glow-blur-cyan bottom-1/4 right-1/10" />

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Featured <span className="text-secondary">Projects</span>
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-4 text-sm sm:text-base">
            A curated showcase of applications built to apply AI logic, prompt structures, and automation routines.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['all', 'ai', 'agent', 'python'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-secondary text-[#111111] shadow-[0_0_15px_rgba(6,182,212,0.4)] font-bold'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat === 'all'
                ? 'All Projects'
                : cat === 'ai'
                ? 'AI & recommender'
                : cat === 'agent'
                ? 'AI Agents'
                : 'Python Core'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                whileHover={{
                  y: -6,
                  borderColor: project.status === 'completed' ? 'rgba(6, 182, 212, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  boxShadow: project.status === 'completed' 
                    ? '0 12px 35px rgba(6, 182, 212, 0.1)'
                    : '0 12px 35px rgba(139, 92, 246, 0.05)',
                }}
                className="glass-panel rounded-2xl border border-white/5 p-6 flex flex-col text-left transition-all duration-300 relative group overflow-hidden"
              >
                {/* Visual Card Header/Thumbnail Placeholder */}
                <div className={`h-40 rounded-xl bg-gradient-to-br ${project.imageGradient} flex items-center justify-center border border-white/5 mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-[#0d0d0d]/40 mix-blend-multiply" />
                  
                  {project.status === 'upcoming' ? (
                    <Compass className="w-12 h-12 text-accent/60 animate-spin" style={{ animationDuration: '8s' }} />
                  ) : (
                    <Code2 className="w-12 h-12 text-secondary/60 group-hover:rotate-6 transition-transform" />
                  )}
                  
                  {/* Status Tag */}
                  <span className={`absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full border ${
                    project.status === 'completed'
                      ? 'bg-secondary/15 border-secondary/30 text-secondary'
                      : 'bg-accent/15 border-accent/30 text-accent animate-pulse'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Info */}
                <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] tracking-wider font-semibold uppercase bg-white/5 px-2.5 py-1 rounded-lg text-gray-300 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleLinkClick(e, project.githubUrl)}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    <span>GitHub</span>
                  </a>

                  {project.status === 'completed' && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleLinkClick(e, project.demoUrl)}
                      className="flex items-center gap-2 text-xs font-semibold text-secondary hover:text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink size={16} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
