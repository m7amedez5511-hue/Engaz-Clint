
import WorksSidebar from '@/components/layout/freelancers/freelancer/works/WoksSidebar'
import WorksMain from '@/components/layout/freelancers/freelancer/works/WorksMain'
import React from 'react'

export default function MyWorks() {
  return (
    <main className="container mx-auto gap-6 px-4 pt-40 pb-10 xl:flex justify-center items-start md:grid grid-cols-2">

      <div className='w-full hidden md:block xl:block'>
        <WorksMain/>
      </div>
      <div className=' collapse-open xl:w-96'>

      <WorksSidebar/>
      </div>
    </main>
  )
}
