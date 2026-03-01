import ChooseHowToAddProject from "@/components/layout/projects/ChooseHowToAddProject";
import { warningIcon } from "@/icons";
import Image from "next/image";

const AddProjectPage = () => {
  return (
    <div className="container my-32">
      <div className="flex justify-between items-center">
        <h2>إضافة مشروع</h2>
        <button className="btn">
          <Image src={warningIcon} alt="warning" width={18} />
          كيف تضيف مشروع
        </button>
      </div>

      <ChooseHowToAddProject />
    </div>
  );
};

export default AddProjectPage;
