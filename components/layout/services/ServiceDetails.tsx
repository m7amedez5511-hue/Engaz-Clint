import {
  arrowWhiteIcon,
  buyIcon,
  cartWhiteIcon,
  clockIcon,
  message2Icon,
  userIcon,
} from "@/icons";
import Image from "next/image";
import Link from "next/link";
import Quantity from "./Quantity";
import BuyersOpinions from "./BuyersOpinions";
import Keywords from "./Keywords";
import SuggestedServicesList from "./SuggestedServicesList";

const ServiceDetails = () => {
  return (
    <div>
      <h1 className="text-2xl">تصميم واجهة مستخدم بفيجما</h1>
      <div className="flex items-center gap-4 mt-4">
        <div className="flex items-center gap-4">
          <Image src={userIcon} alt="user" priority />
          <span>محمود رمضان</span>
        </div>
        <div className="flex items-center gap-4">
          <Image src={clockIcon} alt="clock" priority />
          <span>محمود رمضان</span>
        </div>
      </div>

      <div className="mt-8">
        <img
          src="https://s3-alpha-sig.figma.com/img/7323/c4ab/625a5f6ec0c84148ddcf1a7e065b7d47?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Ny5qNkbpDu-zoUrj95AnpRD6zu7o9ZF~alPD9KpCOlmhNLaG2w~G73ZJeNvuFxHG65GM-MaaAaJSdkfkBzcBvaC9gj2Ox4UoBi8zI8xt5JHnnVgFr5yPtqi4AgKnK2YMOeezBtUSdYNhgP7s2eQkxJGU2euKxwY7WwuOl-l9yxzGzGDgk3rpam4Sph36HPp7VRXcEH65WoMmRhwd~pqm7TDa~679N-uSHNBUSrXV0qBpvo~e5mHr6Z8j5y8BZCcAdzg-jttGjNcXl5J8wcPTqr4bNz39ddu3-7QxzWP9fMBJEN6BChIgcPT0~bvmbjpPFQz7mIC~xq0pY2cxxqNGMA__"
          alt="Shoes"
        />
      </div>

      <div className="border border-gray-300 rounded-lg p-8 mt-8">
        <p className="leading-7">
          تصميم واجهة مستخدم مبتكرة وجذابة هل تبحث عن واجهة مستخدم تتميز
          بالابتكار والإبداع؟ هل ترغب في تصميم تجربة مستخدم لا تُنسى لموقعك أو
          تطبيقك؟ إذا كانت إجابتك بنعم، فأنت في المكان المناسب! خدمتي لتصميم
          واجهة المستخدم تهدف إلى تحويل رؤيتك إلى واقع ملموس، من خلال تقديم
          تصميمات مبتكرة وجذابة تجعل تجربة المستخدم لا تُنسى. سواء كنت بحاجة إلى
          تصميم واجهة موقع إلكتروني، تطبيق جوال، أو منصة تفاعلية، فإنني هنا
          لأضمن لك الحصول على واجهة مستخدم مذهلة تلبي احتياجاتك وتتجاوز توقعاتك.
          باستخدام مهاراتي الاحترافية في تصميم الواجهات وفهمي العميق لتجارب
          المستخدم، سأعمل معك بشكل وثيق لفهم رؤيتك ومتطلبات مشروعك، وأقدم لك
          تصميمات مخصصة تعكس شخصيتك وتلبي احتياجات جمهورك المستهدف بشكل مثالي.
        </p>
      </div>

      <div className="flex justify-center mt-8">
        <div className="dropdown">
          <div tabIndex={0} className="m-1 btn btn-primary text-white">
            أضفات علي الخدمة
            <Image src={arrowWhiteIcon} alt="arrow" priority />
          </div>
          <ul
            tabIndex={0}
            className="p-0 shadow menu dropdown-content z-[1] bg-white rounded-box w-full"
          >
            <li className="hover:bg-primary hover:text-white py-2">
              <Link href="/auth/login">تسجيل الدحول</Link>
            </li>
            <li className="hover:bg-primary hover:text-white py-2">
              <Link href="/auth/register">انشئ حساب</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-200 p-8 rounded-lg mt-8">
        <Quantity />
        <div className="flex justify-between items-center gap-4 mt-6 text-lg px-2">
          <p>الاجمالي :</p>
          <p>3$</p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">
          <button className="btn btn-primary text-white">
            <Image src={cartWhiteIcon} alt="cart" priority />
            أضف إلى السلة
          </button>
          <button className="btn bg-white">
            <Image src={buyIcon} alt="cart" priority />
            اشتري فورا
          </button>
          <button className="btn bg-blue-950 text-white">
            <Image src={message2Icon} alt="cart" priority />
            ارسل رسالة
          </button>
        </div>
      </div>

      <BuyersOpinions />

      <Keywords />
    </div>
  );
};

export default ServiceDetails;
