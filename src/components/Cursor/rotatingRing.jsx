import { motion } from "framer-motion";

const RotatingRing = () => {
  return (
    <motion.div
      animate={{
        rotate: 360,
      }}
      transition={{
        repeat: Infinity,
        duration: 20,
        ease: "linear",
      }}
      className="
      absolute
      w-[180px] sm:w-[300px] lg:w-[420px]
      h-[180px] sm:h-[300px] lg:h-[420px]
      rounded-full
      border-2
      border-dashed
      border-red-500/40
      "
    />
  );
};

export default RotatingRing;