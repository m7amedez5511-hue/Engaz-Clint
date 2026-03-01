import { facebookWhiteIcon, twitterWhiteIcon } from "@/icons";
import Image from "next/image";

const ServiceShere = () => {
  return (
    <div>
      <h6 className="text-center">شارك الخدمة</h6>

      <div className="flex items-center gap-2 mt-8">
        <button className="btn bg-blue-800 text-white">
          <Image src={facebookWhiteIcon} alt="facebook" priority />
          شارك
        </button>
        <button className="btn bg-sky-500 text-white">
          <Image src={twitterWhiteIcon} alt="facebook" priority />
          غرد
        </button>
        <button className="btn bg-gray-400 text-white">
          <Image src={twitterWhiteIcon} alt="facebook" priority />
          نسخ الرابط
        </button>
      </div>
    </div>
  );
};

export default ServiceShere;
