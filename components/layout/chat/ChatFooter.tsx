import { cameraIcon, emojiIcon, fileIcon, micIcon, sendIcon } from "@/icons";
import Image from "next/image";
import { BsServer } from "react-icons/bs";
import { GoLink } from "react-icons/go";
import { FaFile } from "react-icons/fa";

const ChatFooter = () => {
  return (
    <div className="flex items-center gap-4 mt-10">
      <button type="button" className="btn btn-primary size-14 rounded-2xl">
        <Image src={sendIcon} alt="Send" />
      </button>
      <div className="relative w-full">
        <input
          className="w-full border rounded-2xl p-4 pr-32 border-gray-400 focus:border-primary outline-none"
          type="text"
          placeholder="اكتب رسالتك هنا..."
        />
        <div className="absolute top-1/2 -translate-y-1/2 right-6 flex items-center gap-2">
          <button>
            <Image src={cameraIcon} alt="Camera" className="size-7" />
          </button>
          <button>
            <Image src={emojiIcon} alt="Emoji" className="size-7" />
          </button>
          <button>
            <Image src={micIcon} alt="Mic" className="size-7" />
          </button>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 left-6 flex items-center gap-3">
          <div className="dropdown dropdown-top dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn bg-white border-0 text-2xl "
            >
              <BsServer />
            </div>


            {/* send project list */}
            <ul
              tabIndex={0}
              className="dropdown-content  menu bg-secondary text-lg font-bold rounded z-[1] w-96 p-2 shadow-xl"
            >
              <li>
                
                <details open className="bg-white mb-2">
                  <summary>إرسال الديمو</summary>
                  <ul className="text-sm flex justify-center items-center gap-2 mt-2">
                   <li >
                      <a href="" className="px-4 py-2 hover:shadow text-sm  bg-secondary mb-2 rounded-xl font-medium">
                        <FaFile/>إرسال الملف
                      </a>
                   </li>
                   <li >
                      <a href="" className="px-4 py-2  text-sm bg-secondary mb-2 rounded-xl font-medium">
                        <GoLink/>إرسال الرابط
                      </a>
                   </li>
                  </ul>
                </details>


                <details open className="bg-white mb-2">
                  <summary>إرسال المشروع</summary>
                   <ul className="text-sm flex justify-center items-center gap-2 mt-2">
                   <li >
                      <a href="" className="px-4 py-2 hover:shadow text-sm  bg-secondary mb-2 rounded-xl font-medium">
                        <FaFile/>إرسال الملف
                      </a>
                   </li>
                   <li >
                      <a href="" className="px-4 py-2  text-sm bg-secondary mb-2 rounded-xl font-medium">
                        <GoLink/>إرسال الرابط
                      </a>
                   </li>
                  </ul>
                </details>


                <li className="bg-white mb-2 hover:bg-gray-200 rounded   "><span>الموافقة</span> <span className="bg-primary ms-auto fit_content  text-white text-sm text-center">إرسال الموافقة</span></li>


                <details open className="bg-white mb-2">
                  <summary>التعديل</summary>
                  <ul className="text-sm">
                    <li>
                     <input type="text" placeholder="ما هو التعديل" className="bg-gray-200"/>
                    </li>
                   
                  </ul>
                </details>


                <details open className="bg-white mb-2">
                  <summary>الرفض</summary>
                  <ul className="text-sm">
                    <li>
                    <input type="text" placeholder="ما هو سبب الرفض" className="bg-gray-200"/>
                    </li>
                    
                  </ul>
                </details>

              </li>
              
              
            </ul>
          </div>

          <button>
            <Image src={fileIcon} alt="File" className="size-7" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatFooter;
