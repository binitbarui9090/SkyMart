import React from 'react'
import { motion } from 'framer-motion'

/**
 * Design system button.
 * variant: 'primary' (ink, solid) | 'accent' (coral, solid) | 'outline' (bordered) | 'ghost' (text only)
 */
const variants = {
  primary: 'bg-[var(--ink)] text-white border-[var(--ink)] hover:bg-[var(--brand-dark)] hover:border-[var(--brand-dark)]',
  accent: 'bg-[var(--accent)] text-white border-[var(--accent)] hover:bg-[var(--accent-dark)] hover:border-[var(--accent-dark)]',
  outline: 'bg-transparent text-[var(--ink)] border-[var(--border)] hover:border-[var(--ink)]',
  ghost: 'bg-transparent text-[var(--ink)] border-transparent hover:bg-[var(--surface-2)]',
}

const Button = ({
  value,
  textSize = 'text-sm',
  variant = 'primary',
  onclick,
  type = 'button',
  className = '',
  icon,
}) => {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.96 }}
      onClick={onclick}
      className={`
        font-display font-medium capitalize ${textSize} ${variants[variant]}
        inline-flex items-center justify-center gap-2 rounded-full border
        px-5 py-2.5 transition-colors duration-200 cursor-pointer
        ${className}
      `}
    >
      {icon}
      {value}
    </motion.button>
  )
}

export default Button
