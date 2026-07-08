import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import {
  Play,
  RotateCcw,
  Star,
  Circle,
} from "lucide-react";

const ChessBoard = () => {
  const gameRef = useRef(new Chess());

  const [position, setPosition] = useState(gameRef.current.fen());

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(y, {
    stiffness: 120,
    damping: 15,
  });

  const rotateY = useSpring(x, {
    stiffness: 120,
    damping: 15,
  });

  const handleMove = (e) => {
    if (window.innerWidth < 1024) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const rx = ((py / rect.height) - 0.5) * -12;
    const ry = ((px / rect.width) - 0.5) * 12;

    y.set(rx);
    x.set(ry);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const onDrop = (sourceSquare, targetSquare) => {
    const move = gameRef.current.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });

    if (move === null) return false;

    setPosition(gameRef.current.fen());

    return true;
  };

  const resetBoard = () => {
    gameRef.current.reset();
    setPosition(gameRef.current.fen());
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
        scale: .9,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: .9,
        delay: .3,
      }}
      className="relative w-full max-w-[620px] mx-auto"
    >
      {/* Ambient Glow */}

      <div className="absolute inset-0 rounded-[40px] bg-yellow-400/10 blur-[120px]" />

      {/* Glass Card */}

      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          y: -6,
        }}
        className="
        relative
        overflow-hidden
        rounded-[34px]
        border
        border-yellow-400/20
        bg-white/5
        backdrop-blur-3xl
        shadow-[0_20px_80px_rgba(0,0,0,.45)]
        "
      >
        {/* Animated Border */}

        <div className="absolute inset-0 rounded-[34px] border border-white/10 pointer-events-none" />

        {/* Reflection */}

        <motion.div
          animate={{
            x: ["-120%", "170%"],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
          absolute
          inset-y-0
          w-32
          rotate-12
          bg-gradient-to-r
          from-transparent
          via-white/10
          to-transparent
          blur-xl
          "
        />

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">

              <Circle
                size={12}
                fill="#22C55E"
                className="text-emerald-400"
              />

            </div>

            <div>

              <h4 className="font-semibold text-white">
                Live Puzzle
              </h4>

              <p className="text-sm text-white/60">
                White to move
              </p>

            </div>

          </div>

          <motion.div
            whileHover={{
              rotate: 360,
            }}
            transition={{
              duration: .8,
            }}
            className="rounded-xl bg-yellow-400/10 p-3"
          >
            <Star
              size={20}
              className="text-yellow-400"
              fill="currentColor"
            />
          </motion.div>

        </div>

        {/* Board */}

        <div className="p-6">

          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">

            <Chessboard
              id="HeroChessboard"
              position={position}
              onPieceDrop={onDrop}
              arePiecesDraggable={true}
              boardWidth={520}
              customDarkSquareStyle={{
                backgroundColor: "#181818",
              }}
              customLightSquareStyle={{
                backgroundColor: "#f1f1f1",
              }}
              customBoardStyle={{
                borderRadius: "18px",
              }}
            />

          </div>

        </div>
                {/* Bottom Information */}

        <div className="border-t border-white/10 px-6 py-5">

          <div className="grid grid-cols-3 gap-4">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

              <p className="text-xs uppercase tracking-widest text-white/50">
                Difficulty
              </p>

              <h3 className="mt-2 text-xl font-bold text-yellow-400">
                Expert
              </h3>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

              <p className="text-xs uppercase tracking-widest text-white/50">
                Best Move
              </p>

              <h3 className="mt-2 text-xl font-bold text-emerald-400">
                Qh7+
              </h3>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

              <p className="text-xs uppercase tracking-widest text-white/50">
                Rating
              </p>

              <h3 className="mt-2 text-xl font-bold text-white">
                2410
              </h3>

            </div>

          </div>

        </div>

        {/* Action Buttons */}

        <div className="flex flex-col gap-3 border-t border-white/10 p-6 sm:flex-row">

          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="
              flex-1
              rounded-2xl
              bg-gradient-to-r
              from-yellow-500
              to-yellow-400
              px-6
              py-4
              font-semibold
              text-black
              shadow-[0_0_30px_rgba(212,175,55,.35)]
            "
          >
            <span className="flex items-center justify-center gap-3">

              <Play
                size={18}
                fill="currentColor"
              />

              Solve Puzzle

            </span>

          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.96,
            }}
            onClick={resetBoard}
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-6
              py-4
              text-white
              backdrop-blur-xl
            "
          >
            <span className="flex items-center justify-center gap-3">

              <RotateCcw size={18} />

              Reset

            </span>

          </motion.button>

        </div>

      </motion.div>

    </motion.div>
  );
};

export default ChessBoard;