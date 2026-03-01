import Input from "@/components/ui/Input";
import { searchIcon } from "@/icons";
import { brainImg, quizImg } from "@/images";
import Image from "next/image";
import Link from "next/link";

const HelpCenter = () => {
  return (
    <div className="py-32 bg-secondary">
      <div className="container flex flex-col items-center gap-6 w-full">
        <h1>مركز المساعده</h1>
        <p>اهلا بك ..... هنا ستجد كل شيء تحتاجه</p>
        <div className="w-1/2">
          <Input
            type="search"
            placeholder="ابحث عن ..."
            endContent={<Image src={searchIcon} alt="search" />}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
          <div className="p-20 bg-white rounded-lg flex flex-col items-center gap-4">
            <Image src={quizImg} alt="quiz" />
            <h3>الأسئلة الشائعة</h3>
            <p>هنا يمكنك الاطلاع على أكثر الأسئلة التي تهم المستخدمين</p>
            <Link href="/help-center/about_questions" className="text-primary">
              تصفح
            </Link>
          </div>
          <div className="p-20 bg-white rounded-lg flex flex-col items-center gap-4">
            <Image src={brainImg} alt="brain" />
            <h3>بنك الاسأله</h3>
            <p>هنا يمكنك الاطلاع على أكثر الأسئلة التي تهم المستخدمين</p>
            <Link href="/help-center/test-bank" className="text-primary">
              تصفح
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
