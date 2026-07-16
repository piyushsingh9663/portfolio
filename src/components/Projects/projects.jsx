import projects from "../../data/projects";
import ProjectCard from "./projectCards";

const Projects = () => {
  return (
    <section
      id="Projects"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center">

          <p className="text-red-500 tracking-[5px] uppercase">
            Portfolio
          </p>

          <h2 className="text-6xl font-bold mt-5">
            Featured Projects
          </h2>

          <p className="mt-6 text-slate-700 dark:text-gray-400 max-w-2xl mx-auto">
            A collection of full-stack applications showcasing
            scalable architectures, clean UI, secure authentication,
            and modern web technologies.
          </p>

        </div>

        <div className="mt-28 space-y-40">

          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 !== 0}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;