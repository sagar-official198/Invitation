import { motion } from 'framer-motion'

const Scene = ({ children, className = '', id }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.9, ease: 'easeOut' }}
    className={`relative min-h-screen overflow-hidden px-6 py-20 sm:px-10 lg:px-20 ${className}`}
  >
    {children}
  </motion.section>
)

export default Scene
