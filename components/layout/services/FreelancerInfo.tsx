import ServiceCard from "../freelancers/freelancer/tabs/ServiceCard";
import ServiceShere from "./ServiceShere";

const FreelancerInfo = () => {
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
          <li>عدد المبيعات: 10</li>
          <div className="divider"></div>
          <li>رقم الخدمة: 10</li>
          <div className="divider"></div>
          <li>السعر: 100</li>
          <div className="divider"></div>
          <li>مده التسليم: 15 يوم</li>
          <div className="divider"></div>
          <li>طلبات تنفذ الأن : 15 طلب</li>
          <div className="divider"></div>
          <li>الطلبات المكتملة: 10</li>
          <div className="divider"></div>
          <li>العملاء: 5</li>
          <div className="divider"></div>
          <li>المبيعات: 2000</li>
          <div className="divider"></div>
        </ul>

        <ServiceShere />

        <div className="divider mt-20"></div>

        <h6 className="text-center">خدمات لنفس البائع</h6>
        <ServiceCard />
      </div>
    </div>
  );
};

export default FreelancerInfo;
