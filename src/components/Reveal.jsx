import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ as = 'div', className = '', delay = 0, direction = 'up', children, ...props }) {
  const MotionTag = motion[as] || motion.div
  const reduceMotion = useReducedMotion()
  const start = direction === 'right' ? { x: 42, y: 8, rotateY: -7 } : { x: 0, y: 24, rotateY: 0 }
  return <MotionTag
    className={className}
    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, ...start }}
    whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0, rotateY: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={reduceMotion ? { duration: 0 } : { duration: 1.5, delay: delay / 1000, ease: [0.2, 0.72, 0.2, 1] }}
    {...props}
  >{children}</MotionTag>
}
