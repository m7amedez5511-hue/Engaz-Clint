/* eslint-disable @next/next/no-img-element */
"use client";
import Image from "next/image";
import Link from "next/link";
import { arrowWhiteIcon } from "@/icons";
import useDropdown from "@/hooks/useDropdown";
import useAuth from "@/hooks/useAuth";
import { IoIosLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";

import toast from "react-hot-toast";
import "./AuthLinksDropdown.css";

const AuthLinksDropdown = () => {
  const { isOpen, toggleDropdown, dropdownRef } = useDropdown();
  const { isLoggedIn, logout,user } = useAuth();
  // console.log(user,'user');
  
  // console.log(isLoggedIn);
  
  function handelList(params: any) {}
  return (
    <div className="relative mx-2" ref={dropdownRef}>
      {!isLoggedIn ? (
        <>
          <div
            className="m-1 text-white btn btn-primary"
            onClick={toggleDropdown}
          >
            حساب جديد
            <Image
              src={arrowWhiteIcon}
              alt="arrow"
              priority
              className={`transition-all duration-500 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
          {isOpen && (
            <ul className="p-0 shadow menu dropdown-content absolute z-[1] bg-white rounded-box w-full">
              <li className="py-2 hover:bg-primary hover:text-white">
                <Link href="/auth/login">تسجيل الدحول</Link>
              </li>
              <li className="py-2 hover:bg-primary hover:text-white">
                <Link href="/auth/register">انشئ حساب</Link>
              </li>
            </ul>
          )}
        </>
      ) : (
        <>
          <div className="">
            <img
              src={user?.profilePic !== null ?user?.profilePic :"https://via.placeholder.com/50"}
              onClick={toggleDropdown}
              className="w-12 h-12 overflow-hidden border-2 rounded-full cursor-pointer"
              alt=""
            />
            {isOpen && (
              <ul className="text-black bg-white userList rounded-2xl ">
                <li className="flex items-center justify-center px-5 py-2 m-1 hover:bg-primary hover:text-white">
                  <Link href="/" className="ml-2">
                    لوحة التحقق
                  </Link>
                  <IoSettingsOutline size={25} />
                </li>

                <li
                  className="flex items-center justify-center px-5 py-2 m-1 rounded hover:bg-primary hover:text-white"
                  onClick={() => {
                    // logout();
                    // toast.success("تم تسجيل الخروج بنجاح");
                  }}
                >
                  <Link href="/freelancers/1" className="ml-2">
                    الملف الشخصي
                  </Link>{" "}
                  {/* <IoIosLogOut size={25} /> */}
                  <CgProfile size={25} />
                </li>

                <li
                  className="flex items-center justify-center px-5 py-2 m-1 rounded hover:bg-primary hover:text-white"
                  onClick={() => {
                    logout();
                    toast.success("تم تسجيل الخروج بنجاح");
                  }}
                >
                   <span className="ml-2">تسجيل الخروج</span>
                  <IoIosLogOut size={25} />
                </li>
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AuthLinksDropdown;
