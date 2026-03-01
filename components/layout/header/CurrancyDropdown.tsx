"use client";
import Image from "next/image";
import { arrowBlackIcon } from "@/icons";
import useDropdown from "@/hooks/useDropdown";

const CurrancyDropdown = () => {
  const { isOpen, toggleDropdown, dropdownRef } = useDropdown();

  return (
    <div className="relative mx-2" ref={dropdownRef}>
      <button className="flex items-center gap-2" onClick={toggleDropdown}>
        <span className="text-lg font-semibold">USD</span>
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
        <ul className="dropdown-content absolute -left-4 translate-x-0 menu z-[1] bg-white rounded-lg">
          <li className="hover:bg-primary p-2 rounded-lg">
            <span className="text-lg font-semibold">EGP</span>
          </li>
        </ul>
      )}
    </div>
  );
};

export default CurrancyDropdown;
