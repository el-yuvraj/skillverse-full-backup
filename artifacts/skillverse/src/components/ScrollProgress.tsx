import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00d4ff] via-[#8b5cf6] to-[#06b6d4] z-[60] origin-left shadow-[0_0_10px_rgba(0,212,255,0.8)]"
      style={{ scaleX }}
    />
  );
}
