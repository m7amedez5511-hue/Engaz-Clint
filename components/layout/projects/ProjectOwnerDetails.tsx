const ProjectOwnerDetails = () => {
  return (
    <div className="mt-28">
      <div className="flex flex-col items-center gap-6">
        <div className="avatar online">
          <div className="w-44 rounded-full">
            <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
          </div>
        </div>

        <div className="flex items-center gap-14">
          <h4>محمود رمضان</h4>
          <p>مصر</p>
        </div>

        <ul className="flex flex-col w-full mt-8">
          <li>حاله المشروع : مرحلة التنفيذ</li>
          <div className="divider"></div>
          <li>تاريخ النشر : منذ خمس ساعات</li>
          <div className="divider"></div>
          <li>مده التنفيذ : 10 ايام</li>
          <div className="divider"></div>
          <li>الميزانية : 100-200$</li>
          <div className="divider"></div>
          <li>عدد العروض: 25</li>
        </ul>
      </div>
    </div>
  );
};

export default ProjectOwnerDetails;
