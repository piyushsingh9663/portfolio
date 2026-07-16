import ParticleBackground from "./particles";

const Background = () => {
  return (
    <div
      className="
        fixed
        inset-0
        -z-10
        overflow-hidden
        transition-colors
        duration-500
        bg-[#fafafa]
        dark:bg-[#080808]
      "
    >
      {/* Left Glow */}
      <div
        className="
          absolute
          top-0
          left-0
          w-[180px] sm:w-[320px] md:w-96
          h-[180px] sm:h-[320px] md:h-96
          rounded-full
          blur-[160px]
          bg-orange-400/40
          dark:bg-red-500/20
          transition-colors
          duration-500
        "
      />

      {/* Right Glow */}
      <div
        className="
          absolute
          bottom-0
          right-0
          w-[220px] sm:w-[360px] md:w-[500px]
          h-[220px] sm:h-[360px] md:h-[500px]
          rounded-full
          blur-[180px]
          bg-orange-400/40
          dark:bg-red-600/20
          transition-colors
          duration-500
        "
      />

      <ParticleBackground />
    </div>
  );
};

export default Background;