import ProjectDetails from "@/components/layout/projects/ProjectDetails";
import ProjectOwnerDetails from "@/components/layout/projects/ProjectOwnerDetails";

const Project = () => {
  return (
    <div className="container my-32">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-14">
        <ProjectDetails />
        <ProjectOwnerDetails />
      </div>
    </div>
  );
};

export default Project;
