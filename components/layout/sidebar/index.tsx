import React from "react";
import Logo from "../header/Logo";
import Navbar from "../header/Navbar";
import AuthLinksDropdown from "../header/AuthLinksDropdown";
import LangDropdown from "../header/LangDropdown";
import CurrancyDropdown from "../header/CurrancyDropdown";

const Sidebar = () => {
  return (

    <div className="lg:hidden">

     <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />

      <div className="flex-none lg:hidden">
        <label htmlFor="my-drawer-3" aria-label="open sidebar" className=" ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-12 h-12 stroke-current"
            
            >

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </label>
      </div>
      
      <div className="drawer-side z-50">
        <label
          htmlFor="my-drawer-3"
          aria-label="close sidebar"
          className="drawer-overlay"
        >
         
        </label>


        <div className="menu p-4 w-[80%] sm:w-96 min-h-full bg-base-200">
          <div className="flex justify-between items-center">
            <Logo />

            <AuthLinksDropdown />
          </div>
          <div className="divider"></div>
          <Navbar className="block lg:hidden" />
          <div className="divider"></div>
          <div className="lghidden flex justify-around items-center gap-2">
            <LangDropdown />
            <CurrancyDropdown />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
