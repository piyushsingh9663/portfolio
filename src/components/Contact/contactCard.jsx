import { motion } from "framer-motion";

const ContactCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      whileTap={{ scale: 0.98 }}
      className="
        flex
        items-center
        gap-4
        sm:gap-5
        w-full
        rounded-2xl
        border
        border-slate-200
        dark:border-white/10
        bg-white/90
        dark:bg-white/5
        backdrop-blur-xl
        p-4
        sm:p-5
        md:p-6
        shadow-lg
        hover:shadow-2xl
        transition-all
        duration-300
      "
    >
      {/* Icon */}
      <div
        className="
          flex
          items-center
          justify-center
          w-12
          h-12
          sm:w-14
          sm:h-14
          rounded-xl
          bg-red-500
          text-white
          shrink-0
        "
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3
          className="
            text-base
            sm:text-lg
            font-semibold
            text-slate-900
            dark:text-white
          "
        >
          {item.title}
        </h3>

        <p
          className="
            mt-1
            text-sm
            sm:text-base
            text-slate-600
            dark:text-gray-300
            break-words
          "
        >
          {item.value}
        </p>
      </div>
    </motion.a>
  );
};

export default ContactCard;