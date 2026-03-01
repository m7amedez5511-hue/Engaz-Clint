const FilterCategories = () => {
  return (
    <div className="w-full mb-6">
      <h3 className="text-xl font-bold mb-4">الفئات</h3>
      <div className="divider"></div>
      <div className="flex flex-col gap-4">
        {/* Marketing Category */}
        <div className="collapse collapse-arrow bg-base-100 rounded-box">
          <input type="checkbox" />
          <div className="collapse-title text-lg font-medium">تسويق</div>
          <div className="collapse-content">
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">خدمة فيسبوك</span>
            </label>
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">خدمة انستغرام</span>
            </label>
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">خدمة تويتر</span>
            </label>
          </div>
        </div>

        {/* Software Category */}
        <div className="collapse collapse-arrow bg-base-100 rounded-box">
          <input type="checkbox" />
          <div className="collapse-title text-lg font-medium">برمجيات</div>
          <div className="collapse-content">
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">تطوير ويب</span>
            </label>
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">تطوير تطبيقات</span>
            </label>
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">ذكاء اصطناعي</span>
            </label>
          </div>
        </div>

        {/* Video Category */}
        <div className="collapse collapse-arrow bg-base-100 rounded-box">
          <input type="checkbox" />
          <div className="collapse-title text-lg font-medium">فيديو</div>
          <div className="collapse-content">
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">مونتاج</span>
            </label>
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">تصوير</span>
            </label>
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary ml-2" />
              <span className="label-text">تحريك ثلاثي الأبعاد</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterCategories;
