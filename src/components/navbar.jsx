import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Journey",
  "Contact",
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-[#080808]/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="w-full mx-auto h-20 px-5 sm:px-8 lg:px-6 flex items-center justify-between">

        {/* Logo */}

        <a
          href="#Home"
          className="text-3xl font-bold text-slate-900 dark:text-white"
        >
          Piyush
          <span className="text-red-500">
            .
          </span>
        </a>

        {/* Desktop Menu */}

        <ul className="hidden lg:flex items-center gap-10 font-medium text-slate-900 dark:text-gray-300">
          {navLinks.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="relative group"
              >
                {item}

                <span
                  className="
                    absolute
                    left-0
                    -bottom-2
                    h-[2px]
                    w-0
                    bg-red-500
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}

        <div className="flex items-center gap-3">

          {/* Theme */}

          <button
            onClick={() =>
              setTheme(
                resolvedTheme === "dark"
                  ? "light"
                  : "dark"
              )
            }
            className="
              w-11
              h-11
              rounded-full
              border
              border-slate-200
              dark:border-white/10
              bg-white/70
              dark:bg-white/5
              backdrop-blur-xl
              flex
              items-center
              justify-center
              transition-all
              duration-500
              hover:rotate-90
            "
          >
            {resolvedTheme === "dark" ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}
          </button>

          {/* Resume */}

          <a
            href="/resume.pdf"
            className="
              hidden
              lg:flex
              px-6
              py-3
              rounded-full
              bg-red-500
              hover:bg-red-600
              text-white
              font-medium
              transition
            "
          >
            Resume
          </a>

          {/* Mobile Button */}

          <button
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
            className="
              lg:hidden
              w-11
              h-11
              rounded-full
              border
              border-slate-200
              dark:border-white/10
              bg-white/70
              dark:bg-white/5
              backdrop-blur-xl
              flex
              items-center
              justify-center
            "
          >
            {menuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              lg:hidden
              mx-4
              mb-4
              rounded-3xl
              bg-white/90
              dark:bg-[#111]/95
              backdrop-blur-xl
              border
              border-slate-200
              dark:border-white/10
              shadow-xl
              overflow-hidden
            "
          >
            <ul className="flex flex-col py-3">
              {navLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="
                      block
                      px-6
                      py-4
                      text-slate-900
                      dark:text-white
                      hover:bg-red-500/10
                      transition
                    "
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <div className="px-6 pb-6">
              <a
                href="/resume.pdf"
                className="
                  block
                  w-full
                  text-center
                  py-3
                  rounded-xl
                  bg-red-500
                  text-white
                  hover:bg-red-600
                  transition
                "
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;