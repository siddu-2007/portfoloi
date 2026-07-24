import React, { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMousePosition } from '../../hooks/useMousePosition'

export const CustomCursor: React.FC = () => {
  const { x, y, isHovered } = useMousePosition()
  
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  const ringX = useMotionValue(-100)
  const ringY = useMotionValue(-100)

  // Configure spring settings for trailing effect
  const springConfig = { damping: 35, stiffness: 250, mass: 0.3 }
  const cursorSpringX = useSpring(cursorX, { damping: 45, stiffness: 350 })
  const cursorSpringY = useSpring(cursorY, { damping: 45, stiffness: 350 })
  
  const ringSpringX = useSpring(ringX, springConfig)
  const ringSpringY = useSpring(ringY, springConfig)

  useEffect(() => {
    // Only update if cursor coordinates are on screen
    if (x >= 0 && y >= 0) {
      cursorX.set(x)
      cursorY.set(y)
      
      ringX.set(x)
      ringY.set(y)
    }
  }, [x, y, cursorX, cursorY, ringX, ringY])

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="custom-cursor hidden md:block"
        style={{
          left: cursorSpringX,
          top: cursorSpringY,
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? '#8B5CF6' : '#06B6D4',
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Outer Ring */}
      <motion.div
        className="custom-cursor-ring hidden md:block"
        style={{
          left: ringSpringX,
          top: ringSpringY,
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          borderColor: isHovered ? '#8B5CF6' : 'rgba(6, 182, 212, 0.4)',
          backgroundColor: isHovered ? 'rgba(139, 92, 246, 0.1)' : 'rgba(6, 182, 212, 0)',
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  )
}
