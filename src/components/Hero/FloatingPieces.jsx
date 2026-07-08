import { motion } from "framer-motion";
import ChessPiece from "./ChessPiece";

const pieces = [
  {
    id: 1,
    type: "king",
    size: 120,
    className: "top-[6%] left-[4%] hidden lg:block",
    duration: 8,
    delay: 0,
    rotate: -8,
  },
  {
    id: 2,
    type: "queen",
    size: 105,
    className: "top-[12%] right-[5%] hidden md:block",
    duration: 10,
    delay: 1,
    rotate: 8,
  },
  {
    id: 3,
    type: "knight",
    size: 110,
    className: "bottom-[10%] left-[7%] hidden lg:block",
    duration: 9,
    delay: 0.5,
    rotate: 12,
  },
  {
    id: 4,
    type: "bishop",
    size: 95,
    className: "bottom-[16%] right-[8%] hidden md:block",
    duration: 11,
    delay: 1.2,
    rotate: -10,
  },
];

const FloatingPieces = () => {
  return (
    <>
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className={`absolute z-10 ${piece.className}`}
          initial={{
            opacity: 0,
            scale: 0.6,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -18, 0],
            rotate: [
              piece.rotate,
              piece.rotate + 5,
              piece.rotate,
            ],
          }}
          transition={{
            opacity: {
              duration: 1,
              delay: piece.delay,
            },
            scale: {
              duration: 1,
              delay: piece.delay,
            },
            y: {
              repeat: Infinity,
              duration: piece.duration,
              ease: "easeInOut",
            },
            rotate: {
              repeat: Infinity,
              duration: piece.duration + 2,
              ease: "easeInOut",
            },
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-yellow-400/10 blur-3xl scale-125" />

          {/* Glass Circle */}
          <div className="rounded-full border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-[0_0_40px_rgba(212,175,55,0.15)]">
            <ChessPiece
              type={piece.type}
              size={piece.size}
            />
          </div>
        </motion.div>
      ))}
    </>
  );
};

export default FloatingPieces;