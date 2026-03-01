"use client"
import { useState } from "react";
import FilterCategories from "./filters/FilterCategories";
import FilterPrice from "./filters/FilterPrice";

const FilterServices = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Mobile View: Collapsible Filters */}
      <div className="lg:hidden">
        <button
          className="btn btn-primary w-full mb-4 flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>تصفية النتائج</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-5 w-5 transform transition-transform duration-200 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="bg-white shadow-md rounded-lg p-4">
            <FilterCategories />
            <FilterPrice />
          </div>
        )}
      </div>

      {/* Desktop View: Sidebar Filters */}
      <div className="hidden lg:block">
        <div className="sticky top-20">
          <FilterCategories />
          <FilterPrice />
        </div>
      </div>
    </div>
  );
};

export default FilterServices;
