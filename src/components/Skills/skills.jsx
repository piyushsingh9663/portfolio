import { useState } from "react";
import { motion } from "framer-motion";

import skills from "../../data/skills";

import SkillCard from "./skillCards";
import SkillTabs from "./skillTabs";

const Skills = () => {
  const [active, setActive] = useState("Frontend");

  return (
    <section
      id="Skills"
      className="relative py-20 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -left-20 top-10 w-60 h-60 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-red-500/10 blur-[120px] lg:blur-[180px]" />

      <div className="absolute -right-20 bottom-10 w-60 h-60 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-orange-500/10 blur-[120px] lg:blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-red-500 uppercase tracking-[4px] sm:tracking-[6px] text-sm font-semibold">
            My Skills
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white">
            Technologies I Work With
          </h2>

          <p className="mt-5 text-slate-600 dark:text-gray-400 text-base sm:text-lg">
            My technical toolkit for building modern web applications.
          </p>
        </motion.div>

        <div className="mt-12 sm:mt-16 lg:mt-20">

          <SkillTabs
            active={active}
            setActive={setActive}
          />

          <motion.div
            layout
            className="
              mt-10
              grid
              grid-cols-2
              sm:grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              gap-4
              sm:gap-6
              lg:gap-8
            "
          >
            {skills[active].map((skill) => (
              <SkillCard
                key={skill.name}
                Icon={skill.icon}
                name={skill.name}
              />
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Skills;