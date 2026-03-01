import { fileIcon, sendIcon } from "@/icons";
import Image from "next/image";

const FooterSupportChat = () => {
  return (
    <div className="flex items-center gap-4 mt-10">
      <button type="button" className="btn btn-primary size-14 rounded-2xl">
        <Image src={sendIcon} alt="Send" />
      </button>
      <div className="relative w-full">
        <input
          className="w-full border rounded-2xl p-4  border-gray-400 focus:border-primary outline-none"
          type="text"
          placeholder="اكتب رسالتك هنا..."
        />

        <div className="absolute top-1/2 -translate-y-1/2 left-2 flex items-center gap-3">
          <button>
            <Image src={fileIcon} alt="File" className="size-7" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FooterSupportChat;
