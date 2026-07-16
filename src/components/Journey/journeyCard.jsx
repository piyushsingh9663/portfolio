import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const JourneyItem = ({ item, reverse }) => {
  const Icon = item.icon;

  return (
    <motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className={`relative flex mb-12 sm:mb-16 lg:mb-24 ${
    reverse
      ? "justify-start md:justify-end"
      : "justify-start"
  }`}
>
      {/* Timeline Dot */}

      <div
        className="
          absolute
          left-6
          md:left-1/2
          -translate-x-1/2
          z-20
        "
      >
        <div
          className="
            w-12
            h-12
            sm:w-14
            sm:h-14
            lg:w-16
            lg:h-16
            rounded-full
            bg-red-500
            flex
            items-center
            justify-center
            shadow-lg
          "
        >
          <Icon
            className="text-white"
            size={22}
          />
        </div>
      </div>

      {/* Card */}

      <motion.div
        whileHover={{
          y: -6,
        }}
        className="
          ml-16
          md:ml-0
          w-full
          md:w-[42%]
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
        "
      >
        <p
          className="
            text-red-500
            text-xs
            sm:text-sm
            font-semibold
            tracking-wider
          "
        >
          {item.year}
        </p>

        <h3
          className="
            mt-2
            text-2xl
            sm:text-3xl
            font-bold
            text-slate-900
            dark:text-white
          "
        >
          {item.title}
        </h3>

        <p
          className="
            mt-2
            text-sm
            sm:text-base
            text-red-500
          "
        >
          {item.subtitle}
        </p>

        <ul
          className="
            mt-6
            space-y-3
            text-sm
            sm:text-base
            leading-7
            text-slate-700
            dark:text-gray-300
          "
        >
          {item.points.map((point, index) => (
            <li
              key={index}
              className="flex items-start gap-3"
            >
              <CheckCircle2
                size={18}
                className="
                  mt-1
                  text-red-500
                  flex-shrink-0
                "
              />

              <span>{point}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default JourneyItem;