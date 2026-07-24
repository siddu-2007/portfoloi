import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MessageSquare, Download, Code } from 'lucide-react'
import { HeroGraphic } from '../components/HeroGraphic'

const roles = [
  'Aspiring AI Engineer',
  'Python Learner',
  'AI Enthusiast',
]

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(100)

  useEffect(() => {
    const handleType = () => {
      const fullText = roles[roleIndex]
      
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1))
        setTypingSpeed(100)
        
        if (currentText === fullText) {
          // Pause at peak
          setTypingSpeed(2000)
          setIsDeleting(true)
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1))
        setTypingSpeed(50)

        if (currentText === '') {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
          setTypingSpeed(500)
        }
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [currentText, isDeleting, roleIndex, typingSpeed])

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offsetPosition = element.offsetTop - 80
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  const handleDownloadResume = () => {
    // Generate a structured markdown resume file containing actual details
    const textContent = `# ATHIKELA DANA SRI SIDDIK
**Phone:** 9392033369 | **Email:** siddhuathikela@gmail.com
**LinkedIn:** https://www.linkedin.com/in/athikela-siddik-17a2803a2?utm_source=share_via&utm_content=profile&utm_medium=member_android
**GitHub:** https://github.com/siddu-2007

---

## EDUCATION

### Vishnu Institute of Technology (Bhimavaram, Andhra Pradesh)
*Electronic Communication Engineering, B.Tech* | Aug. 2024 – May 2028 (Expected)

### Tirmula Junior College (Bhimavaram, Andhra Pradesh)
*Intermediate (MPC)* | July 2022 – May 2024

---

## EXPERIENCE

### ECE Department, Vishnu Institute of Technology
*Research & Development Team Member* | 2025 – Present
- Designed and developed AI and IoT-based solutions as part of academic research and engineering projects.
- Collaborated with team members to analyze real-world engineering problems and develop innovative hardware and software solutions.
- Applied machine learning, embedded systems, IoT technologies, and data analysis to build intelligent prototypes.
- Presented technical project demonstrations and documentation during departmental reviews and technical events.

### Shrimp Shield – AI-Based Shrimp Disease Prediction System
*AI/ML Developer (ECE Department)* | 2026
- Developed an AI-powered early warning system for predicting viral outbreaks in shrimp aquaculture using environmental and operational data.
- Implemented machine learning models including Random Forest, XGBoost, and LSTM for disease risk prediction.
- Designed backend workflows and contributed to a web/mobile dashboard providing real-time monitoring and prediction alerts.
- Worked in a collaborative engineering team following an end-to-end project development lifecycle.

### IoT-Based Real-Time Carbon Footprint and Environmental Monitoring System
*IoT Developer (ECE Department)* | 2026
- Built an ESP32-based IoT system for monitoring electrical energy consumption and estimating carbon emissions.
- Integrated current, temperature, humidity, and air quality sensors for real-time environmental monitoring.
- Implemented cloud monitoring and alert notifications using Blynk and Telegram IoT platforms.
- Designed a scalable prototype with live visualization on an SPI TFT display for smart environmental monitoring.

---

## PROJECTS

### AI Movie Recommender
*Python, FastAPI, React, TMDB API* | 2026
- Built an AI-powered movie recommendation system that suggests personalized movies based on user preferences.
- Integrated live movie data using the TMDB API to provide up-to-date recommendations.
- Designed a modern, responsive UI with intelligent search and filtering features.

### Mars AI Agent
*Python, FastAPI, Gemini API, React* | 2026
- Developed an AI desktop assistant capable of understanding natural language and performing productivity tasks.
- Implemented an interactive chat interface with AI-powered task execution and automation features.
- Focused on modular architecture, scalable backend services, and an intuitive user experience.

---

## TECHNICAL SKILLS
- **Languages:** HTML/CSS, Python (Basics)
- **Tools/Platforms:** Antigravity, GitHub, Git, ESP32, Blynk, Telegram IoT
`
    const blob = new Blob([textContent], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Athikela_Dana_Sri_Siddik_Resume.md'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 lg:py-0 overflow-hidden grid-lines"
    >
      {/* Glow overlays */}
      <div className="glow-blur-cyan top-1/4 left-1/10" />
      <div className="glow-blur-purple bottom-1/4 right-1/10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-20">
        {/* Left Side: Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="text-secondary font-display text-sm font-semibold tracking-[0.25em] uppercase mb-4">
            Hi, I'm
          </span>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-4">
            Athikela Dana Sri Siddik
          </h1>

          <div className="h-8 md:h-10 mb-6 flex items-center">
            <span className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-[#c084fc] drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]">
              {currentText}
            </span>
            <span className="w-1.5 h-6 md:h-8 ml-1 bg-secondary animate-pulse" />
          </div>

          <p className="text-gray-400 font-sans text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
            I'm an aspiring AI Engineer currently learning Python as the foundation of my AI journey. 
            I'm passionate about Artificial Intelligence, Large Language Models (LLMs), and AI Agents. 
            I enjoy building AI-powered applications while continuously learning modern technologies. 
            My goal is to become a professional AI Engineer capable of creating intelligent solutions 
            that solve real-world problems.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleScrollTo('projects')}
              className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Code size={18} />
              <span>View Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 hover:border-secondary/50 text-white font-medium rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer hover:bg-white/10"
            >
              <MessageSquare size={18} className="text-secondary" />
              <span>Contact Me</span>
            </button>

            <button
              onClick={handleDownloadResume}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-dashed border-white/20 hover:border-accent hover:text-accent text-gray-400 font-medium rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </button>
          </div>
        </motion.div>

        {/* Right Side: Graphic */}
        <motion.div
          className="lg:col-span-5 w-full flex justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
          <HeroGraphic />
        </motion.div>
      </div>
    </section>
  )
}
