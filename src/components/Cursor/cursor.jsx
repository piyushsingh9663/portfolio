import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Cursor = () => {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 10,
        y: position.y - 10,
      }}
      transition={{
        type: "spring",
        stiffness: 600,
        damping: 35,
      }}
      className="
      hidden
      md:block
      fixed
      top-0
      left-0
      w-5
      h-5
      rounded-full
      bg-red-500
      pointer-events-none
      z-[9999]
      mix-blend-difference
      "
    />
  );
};

export default Cursor;