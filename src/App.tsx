import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { LearningJourney } from './sections/LearningJourney'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Education } from './sections/Education'
import { Contact } from './sections/Contact'
import { Footer } from './components/Footer'
import { CustomCursor } from './components/ui/CustomCursor'
import { CanvasParticles } from './components/ui/CanvasParticles'
import { BackToTop } from './components/BackToTop'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { NotFound } from './components/NotFound'

// Main Portfolio Page Layout
const PortfolioMain: React.FC = () => {
  return (
    <>
      <Navbar />
      <main className="relative z-20">
        <Hero />
        <About />
        <LearningJourney />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

// Sub-component wrapper to support navigation inside NotFound
const AppRoutes: React.FC = () => {
  const navigate = useNavigate()
  
  return (
    <Routes>
      <Route path="/" element={<PortfolioMain />} />
      <Route path="*" element={<NotFound onReturn={() => navigate('/')} />} />
    </Routes>
  )
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative min-h-screen bg-[#111111] text-white">
      {/* Matte cement texture overlay & custom grid line system */}
      <div className="concrete-texture" />
      <div className="fixed inset-0 grid-lines opacity-30 pointer-events-none z-0" />
      
      {/* Dynamic interactive neural network particle canvas */}
      <CanvasParticles />

      {/* Premium custom mouse follower */}
      <CustomCursor />

      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <Router>
          <AppRoutes />
        </Router>
      )}
    </div>
  )
}

export default App
