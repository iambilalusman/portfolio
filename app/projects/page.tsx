
import Link from "next/link";
import { projectsData } from "../assets/projectsData";
import ProjectCard from "../Components/Project/ProjectCard";

const ProjectsPage = () => {
  return (
    <main className="mx-auto w-full max-w-5xl bg-white px-5 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">

      {/* Heading + Back Button */}
      <div className="mb-10 flex items-center justify-between gap-4 sm:mb-12">

        <h1 className="text-3xl font-bold text-gray-700 sm:text-4xl">
          All Projects
        </h1>

        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-black hover:text-white sm:text-base"
        >
          <span>←</span>
          Back
        </Link>

      </div>

      {/* Projects */}
      <div className="space-y-8">
        {projectsData.map((project, index) => (
          <ProjectCard
            key={index}
            {...project}
          />
        ))}
      </div>

    </main>
  );
};

export default ProjectsPage;
