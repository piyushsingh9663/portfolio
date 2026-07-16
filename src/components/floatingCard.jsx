import { motion } from "framer-motion";

const tech = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
];

const FloatingCards = () => {
  return (
    <>
      {tech.map((item, index) => (
        <motion.div
          key={item}
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + index,
          }}
          className={`
          absolute
          bg-white/10
          backdrop-blur-xl
          border
          border-white/20
          rounded-xl
          px-5
          py-3
          `}
          style={{
            top: `${20 + index * 20}%`,
            right: `${5 + index * 3}%`,
          }}
        >
          {item}
        </motion.div>
      ))}
    </>
  );
};

export default FloatingCards;