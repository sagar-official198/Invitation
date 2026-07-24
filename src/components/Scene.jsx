import { motion } from "framer-motion";

const Scene = ({ children, className = "", id }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className={`relative w-full min-h-[100svh] px-4 py-20 sm:px-8 lg:px-20 ${className}`}
    >
      {children}
    </motion.section>
  );
};

export default Scene;