import ProjectCard2 from "./ProjectCard2";

const ProjectsList = () => {
  return (
    <div className="w-full mb-20">
      <h3 className="text-2xl font-bold mb-6">مشاريع جديدة</h3>
      <div className="flex flex-col gap-10">
        <ProjectCard2 />
        <ProjectCard2 />
        <ProjectCard2 />
        <ProjectCard2 />
        <ProjectCard2 />
      </div>
    </div>
  );
};

export default ProjectsList;
