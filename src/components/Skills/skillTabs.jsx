const tabs = [
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

const SkillTabs = ({ active, setActive }) => {
  return (
    <div
      className="
        flex
        flex-wrap
        justify-center
        gap-3
        sm:gap-4
        mb-10
        sm:mb-14
      "
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={`
            px-5
            sm:px-6
            py-2.5
            sm:py-3
            rounded-full
            text-sm
            sm:text-base
            font-medium
            transition-all
            duration-300

            ${
              active === tab
                ? "bg-red-500 text-white shadow-lg"
                : "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:bg-red-500/10 hover:border-red-500"
            }
          `}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default SkillTabs;