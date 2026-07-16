import { VscVscode } from "react-icons/vsc";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "react-icons/si";

const skills = {
  Frontend: [
    {
      name: "React",
      icon: FaReact,
    },
    {
      name: "HTML",
      icon: FaHtml5,
    },
    {
      name: "CSS",
      icon: FaCss3Alt,
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
    },
    {
      name: "Tailwind",
      icon: SiTailwindcss,
    },
  ],

  Backend: [
    {
      name: "Node.js",
      icon: FaNodeJs,
    },
    {
      name: "Express",
      icon: SiExpress,
    },
    {
      name: "REST API",
      icon: FaDatabase,
    },
  ],

  Database: [
    {
      name: "MongoDB",
      icon: SiMongodb,
    },
    {
      name: "MySQL",
      icon: SiMysql,
    },
  ],

  Tools: [
    {
      name: "Git",
      icon: FaGitAlt,
    },
    {
      name: "GitHub",
      icon: FaGithub,
    },
    {
      name: "Postman",
      icon: SiPostman,
    },
    {
      name: "VS Code",
      icon: VscVscode,
    },
  ],
};

export default skills;