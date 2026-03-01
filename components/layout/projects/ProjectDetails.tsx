import Image from "next/image";
import Steps from "./Steps";
import { coinsIcon, locationIcon } from "@/icons";
import AddOffferForm from "./AddOffferForm";
import OffersList from "./OffersList";

const ProjectDetails = () => {
  return (
    <div>
      <Steps />

      <div className="my-14">
        <h5 className="text-gray-500 font-medium">العنوان :</h5>
        <h3 className="my-4">مطور مواقع محترف </h3>
        <span className="text-primary">برمجة</span>
        <div className="divider"></div>
        <div>
          <h5 className="text-gray-500 font-medium">وصف المشروع :</h5>
          <p className="mt-4 leading-7">
            نحن بحاجة الى مطور مواقع WordPress موهوب ومحترف (الخبرة مطلوبة)
            لتصميم وتنفيذ مشاريع مميزة وعملية لعملائنا. المهمات الأساسية: 1-
            إنجاز الموقع من الناحية البرمجية backend بالإضافة إلى تصميم المواقع
            ويفضل ان يكون لديه خبره في ال UX Design نحن بحاجة الى مطور مواقع
            WordPress موهوب ومحترف (الخبرة مطلوبة) لتصميم وتنفيذ مشاريع مميزة
            وعملية لعملائنا. المهمات الأساسية: 1- إنجاز الموقع من الناحية
            البرمجية backend بالإضافة إلى تصميم المواقع ويفضل ان يكون لديه خبره
            .
          </p>
        </div>
        <div className="divider"></div>
        <h5 className="text-gray-500 font-medium">المهارات المطلوبه :</h5>
        <div className="flex items-center gap-6 mt-4">
          <button className="btn btn-primary text-white">فوتوشوب</button>
          <button className="btn btn-primary text-white">فوتوشوب</button>
          <button className="btn btn-primary text-white">فوتوشوب</button>
        </div>
        <div className="divider"></div>
        <div className="flex items-center gap-32">
          <div className="flex items-start gap-4">
            <Image src={coinsIcon} alt="coins" />
            <div className="flex flex-col items-center gap-2">
              <span>$10.00</span>
              <span>سعر ثابت</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Image src={locationIcon} alt="locatioin" />
            <span>عمل عن بعد</span>
          </div>
        </div>
        <div className="divider"></div>
      </div>

      <AddOffferForm />

      <OffersList />
    </div>
  );
};

export default ProjectDetails;
