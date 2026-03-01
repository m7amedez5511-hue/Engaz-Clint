import { clockIcon } from "@/icons";
import { Rating } from "@smastrom/react-rating";
import Image from "next/image";

const OfferCard = () => {
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="avatar">
          <div className="w-24 rounded-full">
            <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h6>مينا مرقص</h6>
          <span>مصمم واجه مستخدم</span>
          <Rating style={{ maxWidth: 90 }} value={4} readOnly />
          <div className="flex items-center gap-2">
            <Image src={clockIcon} alt="clock" />
            <span>منذ 18 دقيقة</span>
          </div>
        </div>
      </div>
      <p className="text-center mt-8 leading-7">
        انا مينا مصمم واجهات مستخدم بخبره سنتين و عملت لعده شركات كبري و وكالات
        اعلان, استطيع العمل علي فيجما و كل برامج ادوبي{" "}
      </p>
    </div>
  );
};

export default OfferCard;
