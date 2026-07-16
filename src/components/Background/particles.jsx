import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "next-themes";

const ParticleBackground = () => {
  const [init, setInit] = useState(false);

  const { resolvedTheme } = useTheme();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <Particles
      className="absolute inset-0"
      options={{
        fpsLimit: 60,

        background: {
          color: {
            value: "transparent",
          },
        },

        particles: {
          number: {
            value: 60,
          },

          color: {
            value: isDark ? "#ef4444" : "#dc2626",
          },

          links: {
            enable: true,
            color: isDark ? "#ef4444" : "#dc2626",
            distance: 150,
            opacity: 0.25,
          },

          move: {
            enable: true,
            speed: 1,
          },

          opacity: {
            value: 0.3,
          },

          size: {
            value: 2,
          },
        },

        detectRetina: true,
      }}
    />
  );
};

export default ParticleBackground;