'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* 
        The Transition Surface: 
        Passes across the screen on route change.
      */}
      <motion.div
        className="fixed inset-0 z-[100] pointer-events-none bg-surface-warm"
        initial={{ y: '100%' }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
      
      {/* 
        The Content: 
        Subtly moves and fades in. 
      */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.6, 
          delay: 0.2, // Wait for surface to pass
          ease: [0.16, 1, 0.3, 1] 
        }}
      >
        {children}
      </motion.div>
    </>
  )
}
