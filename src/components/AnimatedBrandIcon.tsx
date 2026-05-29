'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export default function AnimatedBrandIcon({ size = 24, className = "" }: { size?: number, className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: 1,
        rotate: [0, 10, -10, 0]
      }}
      transition={{ 
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'var(--radiant-gradient)',
        padding: '12px',
        borderRadius: '16px',
        boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
        cursor: 'pointer'
      }}
    >
      <Activity size={size} color="white" strokeWidth={3} />
      
      {/* Radiant Glow Ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '16px',
          border: '2px solid var(--primary)',
          zIndex: -1
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut"
        }}
      />
    </motion.div>
  );
}
