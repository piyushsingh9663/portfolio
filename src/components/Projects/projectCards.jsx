import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import TechBadge from "./techBadge";
import {FaGithub as Github} from "react-icons/fa";
import ProjectImage from "./projectImage";

const ProjectCard = ({ project, reverse }) => {
  return (
   <motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 ,ease: "easeOut"
  }}
  className={`
    grid
    grid-cols-1
    lg:grid-cols-2
    gap-10
    lg:gap-16
    xl:gap-20
    items-center
    ${
      reverse
        ? "lg:[&>*:first-child]:order-2"
        : ""
    }
  `}
>
      {/* Image */}

      {/* Image */}

<motion.div
  whileHover={{
    scale: 1.02,
  }}
  transition={{ duration: 0.3 }}
  className="
    relative
    group
    w-full
  "
>
  <div
    className="
      absolute
      -inset-1
      rounded-3xl
      bg-gradient-to-r
      from-red-500
      via-orange-500
      to-red-500
      blur-xl
      opacity-0
      group-hover:opacity-40
      transition
      duration-500
    "
  />

  <ProjectImage image={project.image} />
</motion.div>

      {/* Content */}

      <div className="w-full">

        <div
  className="
    inline-flex
    items-center
    gap-2

    px-3
    py-2

    sm:px-4

    rounded-full

    bg-red-500/10

    border
    border-red-500/20

    text-red-500

    text-xs
    sm:text-sm

    font-medium

    mb-6
  "
>
  🚀 Featured Project
</div>

<h2
  className="
    mt-4

    text-3xl
    sm:text-4xl
    lg:text-5xl

    font-bold
    text-red-500
  "
>          {project.title}
        </h2>

        <p
  className="
    mt-6
    lg:mt-8

    text-sm
    sm:text-base
    lg:text-lg

    leading-7
    sm:leading-8

    text-slate-700
    dark:text-gray-300
  "
>
          {project.description}
        </p>
        

        {/* Tech */}

        <div
  className="
    flex
    flex-wrap

    gap-2
    sm:gap-3

    mt-6
    lg:mt-8
  "
>
          {project.tech.map((tech) => (
            <TechBadge
              key={tech}
              tech={tech}
            />
          ))}
        </div>

        {/* Features */}
        <h4 className="mt-6 mb-3 font-semibold text-red-500">
  Key Highlights
</h4>

        <div
          className="
          grid
grid-cols-1
sm:grid-cols-2          gap-4
          mt-10
          "
        >
          
          {project.features.map((feature) => (
            <div
  key={feature}
  className="
    flex
    items-center
    gap-3

    text-sm
    sm:text-base

    text-slate-700
    dark:text-gray-300
  "
>
  <div
    className="
      w-2
      h-2
      rounded-full
      bg-red-500
      flex-shrink-0
    "
  />

  {feature}
</div>
          ))}
        </div>

        {/* Buttons */}

        <div
  className="
    mt-8
    lg:mt-12

    flex
    flex-wrap

    gap-4
  "
>

         <a
  href={project.live}
  target="_blank"
  rel="noopener noreferrer"
  className="
    group
    relative

    flex
    items-center
    justify-center
    gap-2

    overflow-hidden

    px-6
    sm:px-7

    py-3
    sm:py-4

    rounded-xl

    bg-red-500

    text-white

    font-medium

    transition-all
    duration-300

    hover:shadow-lg
    hover:shadow-red-500/40

    flex-1
    sm:flex-none
  "
>
  <ExternalLink
    size={18}
    className="relative z-10"
  />

  <span className="relative z-10">
    Live Demo
  </span>

  <div
    className="
      absolute
      inset-0

      translate-y-full

      group-hover:translate-y-0

      bg-red-600

      transition-transform
      duration-300
    "
  />
</a>

         <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="
    flex
    items-center
    justify-center
    gap-2

    px-6
    sm:px-7

    py-3
    sm:py-4

    rounded-xl

    border
    border-red-500

    text-slate-900
    dark:text-white

    hover:bg-red-500
    hover:text-white

    transition-all
    duration-300

    flex-1
    sm:flex-none
  "
>
  <Github size={18} />

  GitHub
</a>

        </div>

      </div>
    </motion.div>
  );
};

export default ProjectCard;