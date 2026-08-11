'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

interface ScrollStatementProps {
  lines: string[]
  accentWordIndices: [number, number][] // array of [lineIndex, wordIndex] to highlight in magenta
  theme?: 'light' | 'dark'
}

export default function ScrollStatement({ lines, accentWordIndices, theme = 'light' }: ScrollStatementProps) {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: false, margin: '-20%' })

  // Optional: subtle parallax based on scroll velocity (user requested this for 1-2 places)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })
  
  // Slight horizontal shift for parallax
  const xOffset = useTransform(scrollYProgress, [0, 1], ['-2%', '2%'])

  return (
    <section 
      ref={containerRef}
      className={`py-32 md:py-48 overflow-hidden ${theme === 'dark' ? 'bg-[#042d1c] text-white' : 'bg-surface-sage text-text-primary'}`}
    >
      <div className="container-site">
        <motion.div 
          className="max-w-5xl mx-auto font-display font-bold tracking-tight text-[3.5rem] md:text-[6rem] leading-[1.05]"
          style={{ x: xOffset }}
        >
          {lines.map((line, lineIndex) => {
            const words = line.split(' ')
            return (
              <div key={lineIndex} className="overflow-hidden mb-2 md:mb-4">
                <motion.div
                  initial={{ y: '100%', opacity: 0 }}
                  animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: lineIndex * 0.15,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="flex flex-wrap gap-x-4 md:gap-x-8"
                >
                  {words.map((word, wordIndex) => {
                    const isAccent = accentWordIndices.some(([l, w]) => l === lineIndex && w === wordIndex)
                    
                    return (
                      <span 
                        key={wordIndex}
                        className={`relative inline-block ${isAccent ? 'text-transparent' : ''}`}
                      >
                        {isAccent ? (
                          <>
                            {/* Outline version of the word */}
                            <span 
                              className="absolute inset-0"
                              style={{ 
                                WebkitTextStroke: `2px ${theme === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`, 
                                color: 'transparent' 
                              }}
                            >
                              {word}
                            </span>
                            
                            {/* Fill version that wipes in */}
                            <motion.span
                              className="absolute inset-0 text-primary-500 whitespace-nowrap"
                              initial={{ clipPath: 'inset(0 100% 0 0)' }}
                              animate={isInView ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: 'inset(0 100% 0 0)' }}
                              transition={{ 
                                duration: 1.2, 
                                delay: (lineIndex * 0.15) + 0.4 + (wordIndex * 0.1),
                                ease: [0.16, 1, 0.3, 1] 
                              }}
                            >
                              {word}
                            </motion.span>
                            <span className="invisible">{word}</span>
                          </>
                        ) : (
                          word
                        )}
                      </span>
                    )
                  })}
                </motion.div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
