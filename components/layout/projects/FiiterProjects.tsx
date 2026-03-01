import Input from "@/components/ui/Input";
import { searchIcon } from "@/icons";
import Image from "next/image";

const FiiterProjects = () => {
  return (
    <div className="w-full">
      {/* Search Section */}
      <h3 className="text-xl font-bold mb-2">ابحث عن مشروع</h3>
      <div className="divider"></div>
      <Input
        type="search"
        placeholder="تصوير ، تحريك ثلاثي الابعاد ، تصميم جرافيكي"
        endContent={<Image src={searchIcon} alt="search" />}
      />

      {/* Quick Links */}
      <h4 className="my-6 text-lg font-semibold">هل تبحث عن</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-4">
        <button className="btn btn-outline btn-primary">تصميم شعارات</button>
        <button className="btn btn-outline btn-primary">تصميم مواقع</button>
        <button className="btn btn-outline btn-primary">تحريك ثلاثي الأبعاد</button>
        <button className="btn btn-outline btn-primary">تصوير فوتوغرافي</button>
        <button className="btn btn-outline btn-primary">برمجة تطبيقات</button>
        <button className="btn btn-outline btn-primary">تسويق إلكتروني</button>
      </div>

      {/* Advanced Search */}
      <h3 className="text-xl font-bold mt-8 mb-2">بحث متقدم</h3>
      <div className="divider"></div>

      {/* Work Type */}
      <h4 className="text-lg font-semibold mt-4">نوعية العمل:</h4>
      <div className="flex flex-col gap-2 my-4">
        <label className="label cursor-pointer">
          <input
            type="radio"
            name="workType"
            className="radio checked:bg-primary"
          />
          <span className="label-text ml-2">عمل بشكل حر</span>
        </label>
        <label className="label cursor-pointer">
          <input
            type="radio"
            name="workType"
            className="radio checked:bg-primary"
          />
          <span className="label-text ml-2">دوام كامل</span>
        </label>
        <label className="label cursor-pointer">
          <input
            type="radio"
            name="workType"
            className="radio checked:bg-primary"
          />
          <span className="label-text ml-2">عمل جزئي</span>
        </label>
      </div>

      {/* Skills and Experience */}
      <div className="my-6">
        <h4 className="text-lg font-semibold">المهارات:</h4>
        <select className="select select-bordered w-full mt-2" defaultValue="default">
          <option disabled value="default">
            اختر مهارة
          </option>
          <option>تصميم جرافيكي</option>
          <option>برمجة</option>
          <option>تسويق</option>
          <option>كتابة محتوى</option>
          <option>إدارة مشاريع</option>
        </select>

        <h4 className="text-lg font-semibold mt-6">سنوات الخبرة:</h4>
        <select className="select select-bordered w-full mt-2" defaultValue="default">
          <option disabled value="default">
            اختر سنوات الخبرة
          </option>
          <option>أقل من سنة</option>
          <option>1-3 سنوات</option>
          <option>3-5 سنوات</option>
          <option>أكثر من 5 سنوات</option>
        </select>
      </div>
    </div>
  );
};

export default FiiterProjects;
