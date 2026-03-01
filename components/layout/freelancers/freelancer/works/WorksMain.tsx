import Link from 'next/link'
import React from 'react'
import MainDetails from './MainDetails'

export default function WorksMain() {
  return (<>
  
    <div className='bg-secondary rounded shadow p-3 mb-6'>
        
        {/* headMain */}
        <div className='flex justify-between items-center border-b-2 pb-3 border-secondary mb-4'>
            <h4>عرض الاعمال</h4>
            <Link href={""} className='btn btn-primary text-white'>
            أطلب عرض مماثل
            </Link>
        </div>



        {/* body Mine */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 grid-cols-1  gap-3">

    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl cursor-pointer hover:shadow '>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl cursor-pointer hover:shadow '>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
    
        


        </div>


        


     



    </div>
    {/* Details */}
    <MainDetails/>
  </>
  )
}
