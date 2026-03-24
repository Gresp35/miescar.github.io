/*
 * MiES CAR – Loading Screen
 * Design: Showroom Midnight – logo with red glow pulse animation
 */
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
      onAnimationComplete={onComplete}
    >
      {/* Spot light */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[300px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.45 0.2 25 / 50%) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{
            textShadow: [
              "0 0 20px oklch(0.45 0.2 25 / 0%)",
              "0 0 40px oklch(0.45 0.2 25 / 60%)",
              "0 0 20px oklch(0.45 0.2 25 / 0%)",
            ],
          }}
          transition={{ duration: 1.5, repeat: 1 }}
          className="font-display text-4xl md:text-5xl font-bold text-foreground"
        >
          Mi<span className="text-primary">ES</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="font-heading text-xs uppercase tracking-[0.3em] text-muted-foreground mt-2"
        >
          Araç Uygulama Merkezi
        </motion.div>

        {/* Loading bar */}
        <motion.div className="mt-8 w-32 h-[2px] bg-border rounded-full mx-auto overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
