import React from 'react'
import { MdFilterList } from 'react-icons/md'
import FilterServices from '../FilterServices'
import FilterCategories from './FilterCategories'
import FilterPrice from './FilterPrice'

 const FilterDrawer =()=> {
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
      <FilterCategories />
      <FilterPrice />
    </div>
  </div>
</div>
    </div>
  )
}



export default FilterDrawer
