import { IconHeartFilled } from "@tabler/icons-react";
import { motion, Variants } from "motion/react";
import GradientText from "./GradientText";

export default function Footer() {
  const dotVariants: Variants = {
    pulse: {
      scale: [1, 1.3, 1],
      transition: {
        duration: 1.2,
        repeat: Infinity,
        ease: "easeOut",
      },
    },
  };

  return (
    <footer className="py-16 max-h-3xl border-t border-primary/10 bg-background relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center">
            <div className="text-sm font-mono text-foreground mb-2">
              © 2025 — JEWEL
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/50">
              <p>Built with</p>
              <motion.span
                animate="pulse"
                transition={{ staggerChildren: -0.3, staggerDirection: -1 }}
                className="text-primary"
                variants={dotVariants}
              >
                <IconHeartFilled size={16} />
              </motion.span>
              <p>in late nights</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
