import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Trophy,
  Briefcase,
} from "lucide-react";

const About = () => {
  return (
    <section
      id="About"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-6"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          className="
          absolute
          -left-20
          top-24
          w-60
          h-60
          sm:w-80
          sm:h-80
          lg:w-[420px]
          lg:h-[420px]
          rounded-full
          bg-red-500/10
          blur-[120px]
          lg:blur-[180px]
          "
        />

        <div
          className="
          absolute
          -right-20
          bottom-10
          w-60
          h-60
          sm:w-80
          sm:h-80
          lg:w-[420px]
          lg:h-[420px]
          rounded-full
          bg-orange-400/10
          blur-[120px]
          lg:blur-[180px]
          "
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p
            className="
            text-red-500
            font-semibold
            uppercase
            tracking-[4px]
            sm:tracking-[6px]
            text-sm
            "
          >
            About Me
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
            Know Me Better
          </h2>
        </motion.div>

        {/* Content */}

        <div
          className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-12
          lg:gap-20
          mt-14
          sm:mt-20
          items-center
          "
        >
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="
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
              <h3
                className="
                text-2xl
                sm:text-3xl
                font-bold
                text-slate-900
                dark:text-white
                mb-6
                "
              >
                Full Stack MERN Developer
              </h3>

              <p
                className="
                text-sm
                sm:text-base
                leading-7
                sm:leading-8
                text-slate-700
                dark:text-gray-300
                "
              >
                I'm <strong>Piyush Kumar</strong>, a passionate Full Stack
                MERN Developer who recently completed B.Tech in Computer
                Science & Engineering from BIT Sindri (2022–2026).
              </p>

              <p
                className="
                mt-6
                text-sm
                sm:text-base
                leading-7
                sm:leading-8
                text-slate-700
                dark:text-gray-300
                "
              >
                I enjoy building scalable web applications, solving
                Data Structures & Algorithms problems, and continuously
                learning modern technologies to deliver high-performance,
                user-friendly software.
              </p>
            </div>

            {/* Quote */}

            <div
              className="
              mt-8
              sm:mt-10
              border-l-4
              border-red-500
              pl-5
              italic
              text-base
              sm:text-lg
              leading-7
              text-slate-700
              dark:text-gray-300
              "
            >
              "Building software isn't just writing code — it's solving
              real-world problems with elegant solutions."
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-5
            sm:gap-6
            "
          >
            <StatCard
              icon={<Code2 className="w-7 h-7" />}
              title="Projects"
              value="3+"
            />

            <StatCard
              icon={<Trophy className="w-7 h-7" />}
              title="CodeChef Rating"
              value="1700+"
            />

            <StatCard
              icon={<GraduationCap className="w-7 h-7" />}
              title="CGPA"
              value="7.15"
            />

            <StatCard
              icon={<Briefcase className="w-7 h-7" />}
              title="Experience"
              value="1+ Yrs"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

function StatCard({ icon, title, value }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{ duration: 0.3 }}
      className="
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
      <div className="text-red-500">
        {icon}
      </div>

      <h2
        className="
        mt-5
        text-3xl
        sm:text-4xl
        font-bold
        text-slate-900
        dark:text-white
        "
      >
        {value}
      </h2>

      <p
        className="
        mt-2
        text-sm
        sm:text-base
        text-slate-600
        dark:text-gray-300
        "
      >
        {title}
      </p>
    </motion.div>
  );
}