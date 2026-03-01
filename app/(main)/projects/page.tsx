import FiiterProjects from "@/components/layout/projects/FiiterProjects";
import HeroProjects from "@/components/layout/projects/HeroProjects";
import ProjectsList from "@/components/layout/projects/ProjectsList";

const ProjectsPage = () => {
  return (
    <main className="container mx-auto px-4">
      <HeroProjects />

      <div className="mt-16 grid grid-cols-1 xl:grid-cols-[250px_1fr] gap-14">
        <FiiterProjects />
        <ProjectsList />
      </div>
    </main>
  );
};

export default ProjectsPage;
