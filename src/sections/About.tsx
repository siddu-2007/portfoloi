import React from 'react'
import { motion } from 'framer-motion'
import { Code, BookOpen, Cpu, GraduationCap } from 'lucide-react'

export const About: React.FC = () => {
  const cards = [
    {
      icon: <GraduationCap className="text-secondary w-6 h-6" />,
      title: 'B.Tech Student',
      description:
        "Hello! I'm Athikela Dana Sri Siddik, a B.Tech student passionate about Artificial Intelligence. I study at Vishnu Institute of Technology, Bhimavaram.",
      glowColor: 'rgba(6, 182, 212, 0.15)',
    },
    {
      icon: <BookOpen className="text-[#8B5CF6] w-6 h-6" />,
      title: 'AI Roadmap Beginnings',
      description:
        'I recently started my journey toward becoming an AI Engineer by following a structured AI roadmap, beginning with Python programming.',
      glowColor: 'rgba(139, 92, 246, 0.15)',
    },
    {
      icon: <Code className="text-secondary w-6 h-6" />,
      title: 'Project-First Learner',
      description:
        'As a beginner, I believe in learning by building projects rather than only watching tutorials. Coding hands-on is where true understanding happens.',
      glowColor: 'rgba(6, 182, 212, 0.15)',
    },
    {
      icon: <Cpu className="text-primary w-6 h-6" />,
      title: 'AI Explorer',
      description:
        'I enjoy exploring AI, Prompt Engineering, AI Agents, and Large Language Models while improving my programming and scripting skills every day.',
      glowColor: 'rgba(59, 130, 246, 0.15)',
    },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  return (
    <section id="about" className="relative py-24 bg-[#0d0d0d] overflow-hidden">
      {/* Background glow balls */}
      <div className="glow-blur-purple top-1/3 right-1/10" />
      <div className="glow-blur-cyan bottom-1/3 left-1/10" />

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
            About <span className="text-secondary">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </div>

        {/* Narrative Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16 p-8 glass-panel rounded-2xl border-white/5 relative group"
        >
          {/* Subtle animated border glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
          <p className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed">
            I am Athikela Dana Sri Siddik, currently in my 3rd Year of Bachelor of Technology study. 
            My dream is to become a professional AI Engineer and contribute to innovative AI products 
            that make people's lives easier. I'm currently laying down the bricks by strengthening my Python core, 
            experimenting with models, and understanding agent behaviors.
          </p>
        </motion.div>

        {/* 4 Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{
                y: -6,
                borderColor: 'rgba(6, 182, 212, 0.3)',
                boxShadow: `0 12px 30px ${card.glowColor}`,
              }}
              className="p-8 glass-panel rounded-2xl border border-white/5 flex flex-col text-left transition-all duration-300 relative group overflow-hidden"
            >
              {/* Inner gradient glow */}
              <div 
                className="absolute top-0 left-0 w-24 h-24 rounded-full filter blur-[35px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                style={{ backgroundColor: card.glowColor }}
              />

              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-secondary/30 transition-colors duration-300">
                {card.icon}
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-3 tracking-wide">
                {card.title}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
