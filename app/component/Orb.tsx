import { motion } from "framer-motion";

export default function Orb() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.8, 1, 0.8],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative flex items-center justify-center"
    >
      {/* Outer Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />

      {/* Middle Ring */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          w-56
          h-56
          rounded-full
          border
          border-cyan-400/30
        "
      />

      {/* Inner Orb */}
      <div
        className="
          absolute
          w-40
          h-40
          rounded-full
          bg-cyan-400/10
          backdrop-blur-xl
          border
          border-cyan-300/20
          shadow-[0_0_80px_rgba(34,211,238,0.5)]
          flex
          items-center
          justify-center
        "
      >
        <h1 className="text-5xl font-bold tracking-[8px] text-cyan-300">AI</h1>
      </div>
    </motion.div>
  );
}
