import { motion } from "framer-motion";

const HeroBadge = ({ title, value, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.08,
      }}
      className={`
      absolute
      backdrop-blur-xl
      bg-white/10
      border
      border-white/20
      rounded-2xl
      px-5
      py-4
      shadow-lg
      ${className}
      `}
    >
      <h2 className="text-3xl font-bold text-red-500">
        {value}
      </h2>

      <p className="text-sm text-slate-700 dark:text-gray-300">
        {title}
      </p>
    </motion.div>
  );
};

export default HeroBadge;