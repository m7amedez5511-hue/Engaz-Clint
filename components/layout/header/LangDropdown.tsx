"use client";
import Image from "next/image";
import { arFlagIcon, arrowBlackIcon, enFlagIcon } from "@/icons";
import useDropdown from "@/hooks/useDropdown";

const LangDropdown = () => {
  const { isOpen, toggleDropdown, dropdownRef } = useDropdown();

  return (
    <div className="relative mx-2" ref={dropdownRef}>
      <button className="flex items-center gap-2" onClick={toggleDropdown}>
        <Image src={arFlagIcon} alt="ar" priority width={35} height={35} />
        <Image
          src={arrowBlackIcon}
          alt="arrow"
          priority
          className={`transition-all duration-500 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <ul className="t absolute left-2 bg-white rounded-full size-14 flex justify-center items-center">
          <li className="hover:bg-primary p-2 rounded-full">
            <Image
              src={enFlagIcon}
              alt="en"
              priority
              width={35}
              height={35}
              className="p-0"
            />
          </li>
        </ul>
      )}
    </div>
  );
};

export default LangDropdown;
