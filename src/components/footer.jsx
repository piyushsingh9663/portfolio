import { Mail, Heart } from "lucide-react";
import { motion } from "framer-motion";
import {FaGithub as Github , FaLinkedin as Linkedin} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative py-12 md:py-16 border-t border-black/20 dark:border-white/20">

      <div className="w-full mx-auto px-4 sm:px-6">

        <div className="flex flex-col items-center gap-2 md:gap-6">

          <p className="text-sm md:text-base text-slate-700 dark:text-gray-400 text-center max-w-xl">
            © {new Date().getFullYear()} {" "}
            <span className="font-semibold text-slate-900 dark:text-white">
               Piyush Kumar
            </span>
            . All Rights Reserved.
          </p>

          <div className="flex gap-4 md:gap-6 mt-6">

            <a href="https://github.com/piyushsingh9663" >
              <Github 
              size={24}
              className="hover:text-red-500 cursor-pointer transition"/>
            </a>

            <a href="https://linkedin.com">
              <Linkedin 
              size={24}
              className="hover:text-red-500 cursor-pointer transition"/>
            </a>

            <a href="mailto:piyushsingh5009@gmail.com">
              <Mail 
              size={24}
              className="hover:text-red-500 cursor-pointer transition"/>
            </a>

          </div>
          <motion.div
            whileHover={{
              scale:1.05
            }}
            className="text-sm text-slate-700 dark:text-gray-300 flex items-center gap-2 mt-4"
          >
            Built with
            <Heart
              size={16}
              className="text-red-500 fill-red-500"
            />
              React • Tailwind CSS • Vite         
          </motion.div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;