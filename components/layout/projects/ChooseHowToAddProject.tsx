import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { penIcon, templateIcon } from "@/icons";
import Image from "next/image";
import Link from "next/link";

const ChooseHowToAddProject = () => {
  return (
    <div className="mt-14">
      <Input
        type="text"
        required
        label="عنوان المشروع"
        hint="أدرج عنوانا موجزا يصف مشروعك بشكل دقيق."
      />

      <div className="mt-4">
        <div className="label">
          <span className="flex items-center">
            وصف المشروع <span className="text-red-400 text-2xl">*</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 mt-8 lg:grid-cols-2 md:grid-cols-2 ">
          <Link
            href="/projects/add/choose-from-template"
            className="p-14 border border-gray-300 flex flex-col justify-center items-center gap-4 "
          >
            <Image src={templateIcon} alt="tempelete" priority />
            <h5>اختر من نموذج</h5>
            <span>
              اختر من بين نماذج جاهزة وعدل عليها بما يناسب متطلبات مشروعك
            </span>
          </Link>





          <Link
            href="/projects/add/enter-manually"
            className="p-14 border border-gray-300 flex flex-col justify-center items-center gap-4"
          >
            <Image src={penIcon} alt="tempelete" priority />
            <h5>ادخل يدويا</h5>
            <span>
              اكتب بنفسك وصف وتفاصيل المشروع وحدد المهام المطلوب إنجازها
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-6">
        <Button type="button">انشر الآن</Button>
      </div>
    </div>
  );
};

export default ChooseHowToAddProject;
