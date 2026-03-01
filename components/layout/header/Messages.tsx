"use client";
import Image from "next/image";
import { messageIcon } from "@/icons";
import Link from "next/link";
import useDropdown from "@/hooks/useDropdown";

const Messages = () => {
  const { isOpen, toggleDropdown, dropdownRef } = useDropdown();

  return (
    <div className="relative" ref={dropdownRef}>
      <div role="button" onClick={toggleDropdown}>
        <Image
          src={messageIcon}
          alt="meassage"
          priority
          className="filter-primary"
        />
      </div>
      <span className="absolute -top-1 -right-1 size-4 bg-red-500 text-white rounded-full text-xs flex justify-center items-center">
        1
      </span>
      {isOpen && (
        <ul className="dropdown-content absolute -left-10 z-[1] menu p-2 shadow bg-base-100 rounded-box w-96">
          <li>
            <Link href="/chat" className="flex items-center gap-4">
              <div className="avatar">
                <div className="w-16 rounded-full">
                  <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                </div>
              </div>
              <div>
                <p className="text-primary">
                  استفسار حول تصميم قوالب بريد إلكتروني بلغة html-css
                </p>
                <p className="mt-1">السلام عليكم</p>
                <p className="mt-1.5 text-gray-400 text-xs">منذ ساعة ونص</p>
              </div>
            </Link>
          </li>
          <li>
            <Link href="/chat" className="flex items-center gap-4">
              <div className="avatar">
                <div className="w-16 rounded-full">
                  <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                </div>
              </div>
              <div>
                <p className="text-primary">استفسار حول تعديل موقع إلكتروني</p>
                <p className="mt-1">هل تفهم في php لارفال فيو</p>
                <p className="mt-1.5 text-gray-400 text-xs">منذ ساعة ونص</p>
              </div>
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Messages;
