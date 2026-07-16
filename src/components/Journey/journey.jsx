import journey from "../../data/journey";
import JourneyItem from "./journeyCard";
import { motion } from "framer-motion";

const Journey = () => {
  return (
    <section
      id="Journey"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-6"
    >
      {/* Left Glow */}
      <div
        className="
          absolute
          -left-20
          top-10
          w-56
          h-56
          sm:w-80
          sm:h-80
          lg:w-[500px]
          lg:h-[500px]
          rounded-full
          bg-red-500/10
          blur-[120px]
          lg:blur-[180px]
          pointer-events-none
        "
      />

      {/* Right Glow */}
      <div
        className="
          absolute
          -right-20
          bottom-0
          w-56
          h-56
          sm:w-80
          sm:h-80
          lg:w-[500px]
          lg:h-[500px]
          rounded-full
          bg-orange-500/10
          blur-[120px]
          lg:blur-[180px]
          pointer-events-none
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20 lg:mb-24"
        >
          <p
            className="
              uppercase
              tracking-[4px]
              sm:tracking-[6px]
              text-red-500
              text-sm
              font-semibold
            "
          >
            Journey
          </p>

          <h2
            className="
              mt-4
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            My Journey
          </h2>

          <p
            className="
              mt-5
              text-base
              sm:text-lg
              leading-8
              text-slate-600
              dark:text-gray-400
            "
          >
            Every milestone has shaped my growth as a software engineer.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Timeline Line */}
          <div
            className="
              absolute
              left-6
              md:left-1/2
              top-0
              bottom-0
              w-[3px]
              -translate-x-1/2
              bg-gradient-to-b
              from-red-500
              via-red-400
              to-orange-500
            "
          />

          {journey.map((item, index) => (
            <JourneyItem
              key={item.year}
              item={item}
              reverse={index % 2 !== 0}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Journey;