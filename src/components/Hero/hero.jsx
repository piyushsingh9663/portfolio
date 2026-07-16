import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import FloatingCards from "../floatingCard";
import Tilt from "react-parallax-tilt";
import RotatingRing from "../Cursor/rotatingRing";
import HeroBadge from "./heroBadges";
import { Helmet } from "react-helmet-async";

import {
  Mail,
  ArrowDown,
  Briefcase,
  GraduationCap,
  Trophy,
  Code2,
  CircleCheckBig,
} from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import profile from "../../assets/images/profile.png";

const Hero = () => {
  function InfoRow({ icon, text }) {
  return (
    <div
      className="
      flex
      items-center
      gap-4
      rounded-xl
      bg-slate-100
      dark:bg-white/5
      p-4
      hover:translate-x-2
      transition-all
      duration-300
      "
    >
      <div className="text-red-500">
        {icon}
      </div>

      <span className="text-slate-800 dark:text-gray-200">
        {text}
      </span>
    </div>
  );
}
  return (
    <section
  id="Home"
  className="
  relative
  min-h-screen
  flex
  items-center
  overflow-hidden
  pt-24
  pb-16
  px-5
  sm:px-8
  lg:px-10
  "
>
      
<div
className="
mx-auto
w-full

grid

grid-cols-1

lg:grid-cols-[1.2fr_1fr_1fr]

gap-14

items-center
"
>
        {/* LEFT */}
<Helmet>
    <title>Piyush Kumar | Full Stack MERN Developer</title>

    <meta
      name="description"
      content="Portfolio of Piyush Kumar, Full Stack MERN Developer specializing in React, Node.js, Express, and MongoDB."
    />

    <meta
      name="keywords"
      content="Piyush Kumar, MERN Developer, React Developer, Portfolio"
    />
  </Helmet>
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-red-500 text-lg mb-3">
            Hello There 👋
          </p>

          <h1 className="text-4xl
sm:text-5xl
lg:text-6xl
xl:text-7xl font-bold leading-tight">
            I'm
            <br />
            <span className="text-red-500">
              Piyush Kumar
            </span>
          </h1>

          <div className="text-lg
sm:text-xl
lg:text-2xl mt-5 text-slate-900 dark:text-gray-300 h-10">
            <Typewriter
              words={[
                "Full Stack Developer",
                "MERN Developer",
                "Competitive Programmer",
                "React Developer",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={40}
            />
          </div>

          <p className="mt-6 text-slate-700 dark:text-gray-400 text-base
sm:text-lg
leading-7
sm:leading-8">
            Passionate about building scalable web
            applications, solving DSA problems,
            and crafting beautiful user experiences.
          </p>
<div
className="
mt-10
flex
flex-wrap
gap-4
"
>
           <a
  href="#Projects"
  className="
  group
  px-6
sm:px-8

py-3
sm:py-4

text-sm
sm:text-base
  rounded-full
  bg-red-500
  hover:bg-red-600
  transition
  shadow-lg
  hover:shadow-red-500/50
  "
>
  View Projects
</a>

<a
  href="/resume.pdf"
  className="
  px-6
sm:px-8

py-3
sm:py-4

text-sm
sm:text-base
  rounded-full
  border
  border-red-500
  hover:bg-red-500
  transition
  "
>
  Resume
</a>

          </div>

<div
className="
mt-10
flex
flex-wrap
gap-5
"
>
            <a
  href="https://github.com/piyushsingh9663"
  target="_blank"
  rel="noreferrer"
>
<Github
              size={26}
              className="hover:text-red-500 cursor-pointer transition"
            /></a>

            <a
  href="https://linkedin.com/in/piyush-kumar-57b743259"
  target="_blank"
  rel="noreferrer"
>
<Linkedin
              size={26}
              className="hover:text-red-500 cursor-pointer transition"
            /></a>

            <a
  href="mailto:piyushsingh9663@gmail.com"
  target="_blank"
  rel="noreferrer"
>
<Mail
              size={26}
              className="hover:text-red-500 cursor-pointer transition"
            /></a>
            

            

            

          </div>

        </motion.div>

        {/* CENTER */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >

          <div className="absolute w-[180px] sm:w-[300px] lg:w-[420px] h-[180px] sm:h-[300px] lg:h-[420px] bg-red-500/20 rounded-full blur-[120px]" />
          
        <RotatingRing />
          <Tilt
  tiltMaxAngleX={10}
  tiltMaxAngleY={10}
  glareEnable={true}
  glareMaxOpacity={0.2}
  scale={1.03}
  transitionSpeed={2500}
>
  <motion.img
    animate={{
      y: [0, -8, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 4,
    }}
    src={profile}
    className="relative z-10 top-3 w-29
sm:w-70
md:w-80
lg:w-[280px]
xl:w-[280px]"
  />
</Tilt>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div
  className="
  rounded-3xl
  border
  border-white/10
  dark:bg-white/5
  bg-white/80
  backdrop-blur-xl
  shadow-2xl
  p-6
  sm:p-8
  "
>
  {/* Heading */}

  <div className="flex items-center gap-3 mb-6">

    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
      Quick Highlights
    </h2>

  </div>

  {/* Highlights */}

  <div className="space-y-4">

  <InfoRow
    icon={<Briefcase size={18} />}
    text="Open to Full-Time Opportunities"
  />

  <InfoRow
    icon={<Code2 size={18} />}
    text="Full Stack MERN Developer"
  />

  <InfoRow
    icon={<Trophy size={18} />}
    text="1700+ CodeChef Rating"
  />

  <InfoRow
    icon={<CircleCheckBig size={18} />}
    text="3+ Full Stack Projects"
  />

  <InfoRow
    icon={<GraduationCap size={18} />}
    text="B.Tech Computer Science"
  />

</div>
</div>

        </motion.div>

      </div>

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        onClick={() => {
          document.getElementById("Projects").scrollIntoView({
            behavior: "smooth"
          });
        }}
        className="
hidden
md:block

absolute

bottom-8

left-1/2

-translate-x-1/2

cursor-pointer

text-red-500

dark:text-white
">
        <ArrowDown size={35} />
      </motion.div>

    </section>
  );
};

export default Hero;