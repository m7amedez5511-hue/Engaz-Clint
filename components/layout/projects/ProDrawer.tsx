import React from 'react'
import { MdFilterList } from 'react-icons/md'
import FiiterProjects from './FiiterProjects'
import Input from "@/components/ui/Input";
import { searchIcon } from "@/icons";
import Image from "next/image";

const ProDrawer=()=> {
  return (
    <div className='lg:hidden mt-10 '>
    <div className="drawer z-50">
     <input id="my-drawer" type="checkbox" className="drawer-toggle" />
     <div className="drawer-content">
       {/* Page content here */}
       <label htmlFor="my-drawer" className=" drawer-button">
       <MdFilterList size={40}/>
       </label>
     </div>
     <div className="drawer-side">
       <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
       <div className="menu bg-base-200 text-base-content min-h-full w-80 p-10">
         {/* Sidebar content here */}
        
         <div className="lg:hidden block">
      <h3>ابحث عن مشروع</h3>
      <div className="divider"></div>
      <Input
        type="search"
        placeholder="تصوير ، تحريك ثلاثي الابعاد ، تصميم جرافيكي"
        endContent={<Image src={searchIcon} alt="search" />}
      />
      <h4 className="my-6">هل تبحث عن</h4>

      <div className="grid grid-cols-2 place-items-start gap-8 my-10">
        <button className="text-primary font-semibold p-0 m-0">
          تصميم شعارات
        </button>
        <button className="text-primary font-semibold p-0 m-0">
          تصميم شعارات
        </button>
        <button className="text-primary font-semibold p-0 m-0">
          تصميم شعارات
        </button>
        <button className="text-primary font-semibold p-0 m-0">
          تصميم شعارات
        </button>
        <button className="text-primary font-semibold p-0 m-0">
          تصميم شعارات
        </button>
        <button className="text-primary font-semibold p-0 m-0">
          تصميم شعارات
        </button>
      </div>

      <h3>بحث متقدم</h3>
      <div className="divider"></div>

      <h4>نوعية العمل:</h4>
      <div className="flex flex-col gap-2 my-8">
        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-4">
            <input
              type="radio"
              name="radio-10"
              className="radio checked:bg-primary"
            />
            <span className="label-text">عمل بشكل حر</span>
          </label>
        </div>
        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-4">
            <input
              type="radio"
              name="radio-10"
              className="radio checked:bg-primary"
            />
            <span className="label-text">عمل بشكل حر</span>
          </label>
        </div>
        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-4">
            <input
              type="radio"
              name="radio-10"
              className="radio checked:bg-primary"
            />
            <span className="label-text">عمل بشكل حر</span>
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-6 w-full my-6">
        <h4>المهارات:</h4>
        <select className="select select-bordered" defaultValue="default">
          <option disabled value="default">
            اختر دولة
          </option>
          <option>Star Wars</option>
          <option>Harry Potter</option>
          <option>Lord of the Rings</option>
          <option>Planet of the Apes</option>
          <option>Star Trek</option>
        </select>
        <h4>سنوات الخبرة</h4>
        <select className="select select-bordered" defaultValue="default">
          <option disabled value="default">
            اختر دولة
          </option>
          <option>Star Wars</option>
          <option>Harry Potter</option>
          <option>Lord of the Rings</option>
          <option>Planet of the Apes</option>
          <option>Star Trek</option>
        </select>
      </div>
    </div>
       </div>
     </div>
   </div>
       </div>
  )
}



export default ProDrawer
