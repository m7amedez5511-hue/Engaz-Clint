import HelpCenter from "@/components/layout/helpCenter/HelpCenter";
import Image from "next/image";
import { chatImg, gmailImg } from "@/images";

const HelpCenterPage = () => {
  return (
    <div className="my-32">
      <HelpCenter />
      <div className="container">
        <div className="flex flex-col md:flex-row items-center gap-8 mt-28">
          <div className="flex flex-col gap-4 md:w-1/3 text-center">
            <h3>تواصل معنا</h3>
            <p>
              في حالة إذا كنت تحتاج إلى المزيد من المساعدة فيمكنك مراسلتنا من
              خلال إحدى الطرق التالية
            </p>
          </div>
          <div className="flex items-center gap-4 md:w-1/3 bg-[#F6F6F6] rounded-md p-8">
            <Image src={gmailImg} alt="gmail" />
            <div className="flex flex-col gap-2">
              <h4>البريد الالكتروني</h4>
              <a href="#">Engaz.com</a>
            </div>
          </div>
          <div className="flex items-center gap-4 md:w-1/3 bg-primary/10 rounded-md p-8">
            <Image src={chatImg} alt="chat" />
            <div className="flex flex-col gap-2">
              <h4>محادثه مباشره</h4>
              <a href="#">ابدأ محادثه</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;
