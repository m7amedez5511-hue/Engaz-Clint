"use client";
import Image from "next/image";
import { notificationIcon } from "@/icons";
import Logo from "./Logo";
import useDropdown from "@/hooks/useDropdown";

const Notifications = () => {
  const { isOpen, toggleDropdown, dropdownRef } = useDropdown();

  return (
    <div className="relative" ref={dropdownRef}>
      <div role="button" onClick={toggleDropdown}>
        <Image src={notificationIcon} alt="notification" priority />
      </div>
      <span className="absolute -top-1 -right-1 size-4 bg-red-500 text-white rounded-full text-xs flex justify-center items-center">
        1
      </span>
      {isOpen && (
        <ul className="dropdown-content absolute left-0 z-[1] menu p-2 shadow bg-base-100 rounded-box w-96">
          <li className="flex flex-row flex-now items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="avatar">
                <Logo className="w-16" />
              </div>
              <div>
                <p className="text-primary">
                  تهانينا! حصلت على وسام مستخدم منذ 3 سنوات، سعداء بوجودك معنا
                </p>
                <p className="mt-1.5 text-gray-400 text-xs">منذ ساعة ونص</p>
              </div>
            </div>
          </li>
          <li className="flex flex-row flex-now items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="avatar">
                <Logo className="w-16" />
              </div>
              <div>
                <p className="text-primary">
                  تهانينا! حصلت على وسام مستخدم منذ 3 سنوات، سعداء بوجودك معنا
                </p>
                <p className="mt-1.5 text-gray-400 text-xs">منذ ساعة ونص</p>
              </div>
            </div>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Notifications;
