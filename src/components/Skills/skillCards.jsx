import { motion } from "framer-motion";

const SkillCard = ({ Icon, name }) => {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      transition={{ duration: 0.25 }}
      className="
        group
        rounded-3xl
        border
        border-slate-200
        dark:border-white/10
        bg-white/90
        dark:bg-white/5
        backdrop-blur-xl
        shadow-xl
        p-5
        sm:p-6
        lg:p-8
        flex
        flex-col
        items-center
        justify-center
        gap-4
        transition-all
        duration-300
      "
    >
      <Icon
        className="
          text-4xl
          sm:text-5xl
          lg:text-6xl
          text-red-500
          transition-transform
          duration-300
          group-hover:rotate-12
          group-hover:scale-110
        "
      />

      <h3
        className="
          text-sm
          sm:text-base
          lg:text-lg
          font-semibold
          text-center
          text-slate-900
          dark:text-white
        "
      >
        {name}
      </h3>
    </motion.div>
  );
};

export default SkillCard;