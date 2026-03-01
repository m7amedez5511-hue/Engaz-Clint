import { templateIcon } from "@/icons";
import Image from "next/image";
import ProjectTemplateCard from "./ProjectTemplateCard";

const ProjectTemplateList = () => {
  return (
    <div>
      <h4 className="flex items-center gap-2">
        <Image src={templateIcon} alt="template" width={52} />
        <span>اختر من نموذج</span>
      </h4>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 place-items-center gap-8 mt-8">
        <ProjectTemplateCard />
        <ProjectTemplateCard />
        <ProjectTemplateCard />
        <ProjectTemplateCard />
        <ProjectTemplateCard />
      </div>
    </div>
  );
};

export default ProjectTemplateList;
