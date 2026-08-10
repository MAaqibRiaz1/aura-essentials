import React from 'react';
import { motion } from 'framer-motion';

interface GlowingButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'violet' | 'cyan';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function GlowingButton({
  children,
  onClick,
  variant = 'violet',
  disabled = false,
  loading = false,
  className = '',
  type = 'button',
}: GlowingButtonProps) {
  const btnClass = variant === 'violet' ? 'btn-gradient' : 'btn-gradient-cyan';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ translateY: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${btnClass} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''} ${className} flex items-center justify-center px-4 py-2 font-medium rounded-md text-white shadow-lg`}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </motion.button>
  );
}
