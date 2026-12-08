import { motion } from "framer-motion";

interface EnvelopeArtProps {
  isOpen?: boolean;
}

function FlowerSprig({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`letter-flower letter-flower-${side}`}
      viewBox="0 0 150 190"
      fill="none"
      aria-hidden="true"
    >
      <path d="M76 188C82 147 74 111 53 73M77 164C98 142 112 121 119 95M71 145C49 130 34 113 27 91" />
      <path d="M70 154C51 132 40 127 26 126C38 143 52 151 70 154Z" />
      <path d="M91 141C103 119 113 114 128 111C120 129 108 138 91 141Z" />
      <path d="M54 111C42 91 30 85 15 83C22 101 35 108 54 111Z" />
      <g className="letter-flower-bloom">
        <path d="M48 72C34 57 42 39 55 42C56 25 76 25 79 42C96 35 106 52 92 66C102 79 88 93 74 84C61 97 43 88 48 72Z" />
        <circle cx="70" cy="65" r="8" />
      </g>
      <g className="letter-flower-bloom letter-flower-bloom-small">
        <path d="M109 94C99 83 105 70 115 73C116 60 131 60 133 73C146 68 152 81 142 91C149 101 139 112 128 105C118 114 105 107 109 94Z" />
        <circle cx="127" cy="91" r="6" />
      </g>
      <g className="letter-flower-bloom letter-flower-bloom-pink">
        <path d="M17 86C5 73 12 59 23 62C24 48 40 48 42 62C56 56 63 71 52 82C60 94 48 105 36 97C26 108 12 100 17 86Z" />
        <circle cx="35" cy="82" r="6" />
      </g>
    </svg>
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
