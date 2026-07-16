import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

const ProjectImage = ({ image }) => {
  return (
    <Tilt
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      scale={1.02}
      glareEnable
      glareMaxOpacity={0.15}
      transitionSpeed={2500}
      className="group w-full"
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="
          relative
          overflow-hidden
          rounded-2xl
          sm:rounded-3xl
        "
      >
        {/* Live Badge */}

        <div
          className="
            absolute
            top-3
            left-3
            sm:top-5
            sm:left-5
            z-20

            px-3
            py-1.5

            sm:px-4
            sm:py-2

            rounded-full

            bg-green-500

            text-white

            text-xs
            sm:text-sm

            font-semibold

            shadow-lg
          "
        >
          🟢 Live
        </div>

        {/* Glow */}

        <div
          className="
            absolute
            -inset-1

            rounded-2xl
            sm:rounded-3xl

            bg-gradient-to-r
            from-red-500
            via-orange-400
            to-red-500

            blur-xl
            sm:blur-2xl

            opacity-0
            group-hover:opacity-50

            transition
            duration-500
          "
        />

        {/* Screenshot */}

        <img
          src={image}
          alt="Project Screenshot"
          className="
            relative
            z-10

            w-full

            aspect-video

            object-cover

            rounded-2xl
            sm:rounded-3xl

            transition-all
            duration-700

            group-hover:scale-105
          "
        />

        {/* Shine Animation */}

        <div
          className="
            absolute
            inset-0

            -translate-x-full
            group-hover:translate-x-full

            transition-transform
            duration-1000

            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
          "
        />
      </motion.div>
    </Tilt>
  );
};

export default ProjectImage;