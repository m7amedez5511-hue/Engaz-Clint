import useAuth from "@/hooks/useAuth";
import { boxIcon, eyeIcon, usersIcon } from "@/icons";
import { Rating } from "@smastrom/react-rating";
import Image from "next/image";

const WhoAmITabContent = () => {
  const { user } = useAuth();
  const aboutMe = user?.aboutMe !== null ? user?.aboutMe : "Not found";

  return (
    <div className="py-10 mt-4">
      <div className="w-full p-10 text-center rounded-lg bg-secondary lg:p-20">
        {aboutMe}
      </div>

      <div className="grid grid-cols-1 gap-12 mt-20 lg:grid-cols-2">
        <div className="bg-secondary rounded-xl">
          <h5 className="p-6 pb-0">احصائياتي</h5>
          <div className="divider"></div>
          <ul>
            <li className="flex items-center justify-between p-6">
              <div className="flex items-center gap-8">
                <Image src={eyeIcon} alt="avatar" width={30} height={30} />
                <p>اخر تسجيل</p>
              </div>
              <div>منذ 24 ساعة</div>
            </li>
            <div className="divider"></div>
            <li className="flex items-center justify-between p-6">
              <div className="flex items-center gap-8">
                <Image src={boxIcon} alt="avatar" width={35} height={35} />
                <p>الخدمات</p>
              </div>
              <div>160</div>
            </li>
            <div className="divider"></div>
            <li className="flex items-center justify-between p-6">
              <div className="flex items-center gap-8">
                <Image src={usersIcon} alt="avatar" width={35} height={35} />
                <p>العملاء</p>
              </div>
              <div>500</div>
            </li>
          </ul>
        </div>
        <div className="bg-secondary rounded-xl">
          <div className="flex items-center justify-between p-6 pb-0">
            <h5>تقييماتي</h5>
            <div className="flex items-center gap-4">
              <p>تقييم 500</p>
              <Rating style={{ maxWidth: 100 }} value={4} readOnly />
              <span>(4.0)</span>
            </div>
          </div>
          <div className="divider"></div>
          <ul className="flex flex-col gap-10 p-10 pt-0 mt-8">
            <li className="flex items-center justify-between">
              <Rating style={{ maxWidth: 100 }} value={5} readOnly />
              <p>تقييم 500</p>
            </li>
            <li className="flex items-center justify-between">
              <Rating style={{ maxWidth: 100 }} value={4} readOnly />
              <p>تقييم 500</p>
            </li>
            <li className="flex items-center justify-between">
              <Rating style={{ maxWidth: 100 }} value={3} readOnly />
              <p>تقييم 500</p>
            </li>
            <li className="flex items-center justify-between">
              <Rating style={{ maxWidth: 100 }} value={2} readOnly />
              <p>تقييم 500</p>
            </li>
            <li className="flex items-center justify-between">
              <Rating style={{ maxWidth: 100 }} value={1} readOnly />
              <p>تقييم 500</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-20 bg-secondary rounded-xl">
        <div className="p-6 pb-0">
          <h5>مهاراتي</h5>
        </div>
        <div className="divider"></div>
        <ul className="flex flex-wrap items-center justify-center gap-6 p-8">
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
          <li className="flex items-center justify-center h-16 p-4 text-white rounded-lg w-52 bg-primary">
            تجربة المستخدم (UX)
          </li>
        </ul>
      </div>
    </div>
  );
};

export default WhoAmITabContent;
