import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a1128]">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative"
      >
        <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" />
        <Rocket className="w-24 h-24 text-primary animate-float relative z-10 drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" />
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-8 text-3xl font-bold tracking-widest gradient-text"
      >
        SKILLVERSE
      </motion.h1>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
        className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mt-4 rounded-full"
      />
    </div>
  );
}
