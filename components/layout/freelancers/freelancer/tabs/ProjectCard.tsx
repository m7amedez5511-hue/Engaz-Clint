import { bagIcon, coinsIcon, locationIcon, saveIcon } from "@/icons";
import Image from "next/image";

const ProjectCard = () => {
  return (
    <div className="p-6 border border-gray-300 flex flex-col items-start gap-4 relative">
      <div className="absolute bottom-8 lg:top-8 left-8 cursor-pointer">
        <Image src={saveIcon} alt="save" priority />
      </div>
      <div className="avatar">
        <div className="w-full lg:w-20 rounded">
          <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-4 mb-4">
          <h5 className="text-sm">محمود رمضان</h5>
          <button className="btn btn-success btn-sm text-white">مكتمل</button>
        </div>
        <h3>مطور مواقع محترف</h3>

        <div className="flex flex-wrap items-center gap-4 lg:gap-6 my-6">
          <div className="flex items-center gap-2">
            <Image src={locationIcon} alt="location" priority />
            <p>الولايات المتحده الأمريكية</p>
          </div>
          <span>.</span>
          <div className="flex items-center gap-2">
            <Image src={coinsIcon} alt="coins" priority />
            <p>$600 - 800$</p>
          </div>
          <span>.</span>
          <div className="flex items-center gap-2">
            <Image src={bagIcon} alt="bag" priority />
            <p>60 يوم</p>
          </div>
        </div>

        <p className="leading-8 lg:pl-44">
          نحن بحاجة الى مطور مواقع WordPress موهوب ومحترف (الخبرة مطلوبة) لتصميم
          وتنفيذ مشاريع مميزة وعملية لعملائنا. المهمات الأساسية: 1- إنجاز الموقع
          من الناحية البرمجية backend بالإضافة إلى تصميم المواقع ويفضل ان يكون
          لديه خبره في ال UX Design.{" "}
        </p>

        <div className="flex items-center gap-8 my-4">
          <p>20 عرض</p>
          <p>منذ ساعتين</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
