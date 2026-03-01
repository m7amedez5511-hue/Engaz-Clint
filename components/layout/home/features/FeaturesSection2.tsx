import { featureImg } from "@/images";
import Image from "next/image";

const FeaturesSection2 = () => {
  return (
    <div className="container my-24 md:my-44">
      <div className="flex flex-wrap lg:flex-nowrap lg:gap-32">
        <div className="relative">
          <Image src={featureImg} alt="feature" priority />
          <div className="flex flex-col items-center absolute top-14 left-1/2">
            <h2 className="text-primary text-4xl font-medium">500+</h2>
            <span>منجز</span>
          </div>
          <div className="flex flex-col items-center absolute top-28 left-[80%]">
            <h2 className="text-primary text-4xl font-medium">100+</h2>
            <span>مشروع منجز</span>
          </div>
          <div className="flex flex-col items-center absolute top-1/2 sm:top-60 left-1/2">
            <h2 className="text-primary text-4xl font-medium">300+</h2>
            <span>مشروع</span>
          </div>
        </div>
        <div className="flex flex-col pt-24">
          <h2 className="text-3xl lg:text-4xl font-semibold leading-[60px]">
            ابحث عن أفضل <span className="text-primary">المنجزين</span> هنا
          </h2>
          <p className="text-gray-400 mt-8">
            حل متقدم للشركات والمؤسسات لتوظيف المنجزين وإدارة المشاريع
          </p>
          <ul className="text-gray-400 list-disc mt-4 pr-6">
            <li className="mt-4">
              مكن فريقك من توظيف المنجزين لتلبية متطلباتهم من المهارات
            </li>
            <li className="mt-4">
              انشئ نموذج التوظيف المناسب لسير العمل في شركتك
            </li>
            <li className="mt-4">
              تعاون مع الفريق على إدارة المشاريع والمنجزين من مكان واحد
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection2;
