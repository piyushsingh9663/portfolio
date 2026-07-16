import { motion } from "framer-motion";

const TechBadge = ({ tech }) => {
  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.05,
      }}
      transition={{ duration: 0.25 }}
      className="
        px-3
        py-2
        sm:px-4
        sm:py-2.5

        rounded-full

        border
        border-red-500/20
        dark:border-red-500/30

        bg-white/90
        dark:bg-white/5

        backdrop-blur-xl

        text-xs
        sm:text-sm
        lg:text-base

        font-medium

        text-slate-700
        dark:text-gray-200

        shadow-md

        hover:border-red-500
        hover:text-red-500

        transition-all
        duration-300

        cursor-default
        select-none
      "
    >
      {tech}
    </motion.div>
  );
};

export default TechBadge;