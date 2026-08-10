import React from 'react';
import { motion } from 'framer-motion';

interface AmbientCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'violet' | 'cyan' | 'none';
  onClick?: () => void;
}

export default function AmbientCard({
  children,
  className = '',
  glowColor = 'none',
  onClick,
}: AmbientCardProps) {
  const glowClass = 
    glowColor === 'violet' ? 'hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:border-[#8A2BE2]' :
    glowColor === 'cyan' ? 'hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:border-[#00F0FF]' : '';

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      className={`glass-card transition-all duration-300 ${glowClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}
