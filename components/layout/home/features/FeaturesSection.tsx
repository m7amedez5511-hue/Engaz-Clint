import { lockIcon, reportIcon, safetyIcon } from "@/icons";
import FeatureItem from "./FeatureItem";

const FeaturesSection = () => {
  return (
    <div className="container mt-14 lg:-mt-24 relative">
      <div className="lg:p-12 lg:bg-white flex flex-wrap justify-around items-center gap-8 lg:shadow-xl rounded-lg">
        <FeatureItem
          imgSrc={lockIcon}
          title="إنشاء حساب"
          desc="أولا عليك إنشاء حساب هنا"
        />
        <FeatureItem
          imgSrc={reportIcon}
          title="عمل بحث"
          desc="ابحث عن أفضل المنجزين الحر هنا"
        />
        <FeatureItem
          imgSrc={safetyIcon}
          title="حفظ وتطبيق"
          desc="تقدم بطلبك أو احفظه وابدأ عملك"
        />
      </div>
    </div>
  );
};

export default FeaturesSection;
