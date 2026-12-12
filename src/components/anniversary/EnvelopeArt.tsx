import { motion } from "framer-motion";
import rosePhoto from "@/assets/rose-flower.jpg";

interface EnvelopeArtProps {
  isOpen?: boolean;
}

function FlowerSprig({ side }: { side: "left" | "right" }) {
  return (
    <div className={`letter-flower letter-flower-${side}`} aria-hidden="true">
      <img src={rosePhoto} alt="" />
    </div>
  );
}

export function EnvelopeArt({ isOpen = false }: EnvelopeArtProps) {
  return (
    <div className="letter-art" aria-hidden="true">
      <FlowerSprig side="left" />
      <div className={`letter-envelope${isOpen ? " is-open" : ""}`}>
        <motion.div
          className="letter-insert"
          animate={{ y: isOpen ? -72 : 0 }}
          transition={{ duration: 1.05, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span>For my favorite person</span>
          <i>With all my love</i>
        </motion.div>
        <div className="letter-envelope-back" />
        <div className="letter-envelope-front" />
        <motion.div
          className="letter-envelope-flap"
          animate={{ rotateX: isOpen ? 180 : 0 }}
          transition={{ duration: 1.05, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <motion.span
          className="letter-wax-seal"
          animate={{ scale: isOpen ? 0.72 : 1, opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          ♡
        </motion.span>
      </div>
      <FlowerSprig side="right" />
    </div>
  );
}
